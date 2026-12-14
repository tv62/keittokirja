// Web Push ilman kirjastoja: VAPID-tunniste (RFC 8292) ja viestin salaus aes128gcm (RFC 8291), vain WebCrypto.
// Toimii Denossa (Supabase Edge Functions) ja Nodessa (testit).
const enc = new TextEncoder();

export function b64u(buf: ArrayBuffer | Uint8Array) {
  const b = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = "";
  for (const x of b) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function fromB64u(s: string) {
  const t = s.replace(/-/g, "+").replace(/_/g, "/"), pad = t + "===".slice((t.length + 3) % 4);
  return Uint8Array.from(atob(pad), (c) => c.charCodeAt(0));
}
const concat = (...a: Uint8Array[]) => { const out = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { out.set(x, i); i += x.length; } return out; };
async function hmac(key: Uint8Array, data: Uint8Array) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}

// Uusi VAPID-avainpari: julkinen avain base64url (65 tavua, selaimelle) ja yksityinen JWK (tietokantaan)
export async function generateVapid() {
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]) as CryptoKeyPair;
  return { publicKey: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)), privateJwk: await crypto.subtle.exportKey("jwk", kp.privateKey) };
}

export async function vapidAuth(endpoint: string, publicKey: string, privateJwk: JsonWebKey, sub: string, now = Date.now()) {
  const header = b64u(enc.encode(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const claims = b64u(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 12 * 3600, sub })));
  const { key_ops: _ko, ext: _ext, ...jwk } = privateJwk as JsonWebKey & { key_ops?: string[]; ext?: boolean };
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(`${header}.${claims}`));
  return `vapid t=${header}.${claims}.${b64u(sig)}, k=${publicKey}`;
}

// Salaus selaimen avaimille (p256dh, auth). Palauttaa koko viestirungon: otsake (salt, rs, palvelimen julkinen avain) + salattu teksti.
export async function encrypt(payload: Uint8Array, p256dh: string, auth: string, fixed?: { salt: Uint8Array; keys: CryptoKeyPair }) {
  const ua = fromB64u(p256dh), authSecret = fromB64u(auth);
  const as = fixed?.keys || await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]) as CryptoKeyPair;
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", as.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, as.privateKey, 256));
  const prkKey = await hmac(authSecret, ecdh);
  const ikm = await hmac(prkKey, concat(enc.encode("WebPush: info\0"), ua, asPub, new Uint8Array([1])));
  const salt = fixed?.salt || crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, concat(enc.encode("Content-Encoding: aes128gcm\0"), new Uint8Array([1])))).slice(0, 16);
  const nonce = (await hmac(prk, concat(enc.encode("Content-Encoding: nonce\0"), new Uint8Array([1])))).slice(0, 12);
  const key = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, concat(payload, new Uint8Array([2]))));
  const head = new Uint8Array(21 + asPub.length);
  head.set(salt, 0); new DataView(head.buffer).setUint32(16, 4096); head[20] = asPub.length; head.set(asPub, 21);
  return concat(head, ct);
}

export type PushSub = { endpoint: string; p256dh: string; auth: string };
export type Vapid = { publicKey: string; privateJwk: JsonWebKey; sub: string };

// Lähettää yhden viestin. Palauttaa { status, text }: 201 = ok, 404/410 = tilaus vanhentunut (poista).
export async function sendPush(s: PushSub, data: unknown, v: Vapid, opt: { ttl?: number; topic?: string; urgency?: string } = {}, f: typeof fetch = fetch) {
  const body = await encrypt(enc.encode(JSON.stringify(data)), s.p256dh, s.auth);
  const headers: Record<string, string> = {
    "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: String(opt.ttl ?? 6 * 3600),
    Urgency: opt.urgency || "normal", Authorization: await vapidAuth(s.endpoint, v.publicKey, v.privateJwk, v.sub),
  };
  if (opt.topic) headers.Topic = opt.topic;
  const r = await f(s.endpoint, { method: "POST", headers, body });
  return { status: r.status, text: (await r.text().catch(() => "")).slice(0, 200) };
}
