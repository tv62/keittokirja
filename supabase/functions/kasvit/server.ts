// Kasvit-palvelinfunktio (Supabase Edge Function "kasvit", verify_jwt pois: jokainen reitti tarkistaa oikeuden itse).
//  GET  ?t=<kalenterin avain>               → kalenteri (.ics), tilataan iPhonen Kalenteriin
//  POST {run:"cron"}  + x-kasvit-cron         → aamu- ja iltailmoitukset (pg_cron 10 min välein)
//  POST {run:"preview", at?} + x-kasvit-cron  → samat viestit näytettäväksi, ei lähetetä (tarkistukseen)
//  POST {test:<endpoint>}                     → testi-ilmoitus laitteelle (laitteen osoite on tunniste, enintään 1 / 15 s)
//  POST {today:true} + käyttäjän tunnus      → Koti-sovelluksen kasvikortti (Tänään-lista käyttäjän oikeuksilla: RLS rajaa)
// Tiedot luetaan palvelimen avaimella (service_role); salaisuudet ovat tietokannassa (private.kasvit_cfg, ks. KASVIT.md).
import { addDays, eveningMsgs, fiNow, icsFeed, makeModel, minutesOf, morningMsgs, testMsg, todayView, type Msg } from "./logic.ts";
import { generateVapid, sendPush, type Vapid } from "./webpush.ts";

type Env = Record<string, string | undefined>;
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info" };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const VAPID_SUB = "https://tv62.github.io/keittokirja/kasvit.html";

// Vakioaikainen vertailu salaisuuksille
function same(a: string, b: string) {
  if (!a || !b || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

// Selaimen julkinen avain (vain, jos pyynnöstä puuttuu apikey-otsake)
function publicKey(env: Env) {
  try { const k = JSON.parse(env.SUPABASE_PUBLISHABLE_KEYS || "{}"); const v = Object.values(k)[0]; if (typeof v === "string" && v) return v; } catch { /* ei */ }
  return env.SUPABASE_ANON_KEY || "";
}

function serviceKey(env: Env) {
  try { const k = JSON.parse(env.SUPABASE_SECRET_KEYS || "{}"); const v = Object.values(k)[0]; if (typeof v === "string" && v) return v; } catch { /* ei uusia avaimia */ }
  return env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SECRET_KEY || "";
}

export async function handle(req: Request, env: Env, f: typeof fetch = fetch, now = new Date()): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  const base = env.SUPABASE_URL, key = serviceKey(env);
  if (!base || !key) return json({ error: "palvelimen asetukset puuttuvat" }, 500);
  // REST-kutsut annetuilla otsakkeilla: palvelimen avain (ajastus, testi, kalenteri) tai käyttäjän oma tunnus (today)
  const mkRest = (H: Record<string, string>) => async (path: string, init: RequestInit = {}) => {
    const r = await f(`${base}/rest/v1/${path}`, { ...init, headers: { ...H, ...(init.headers as Record<string, string> || {}) } });
    const t = await r.text();
    if (!r.ok) throw Object.assign(new Error(`${path.split("?")[0]} ${r.status} ${t.slice(0, 200)}`), { status: r.status });
    return t ? JSON.parse(t) : null;
  };
  const H: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) H.Authorization = `Bearer ${key}`;
  const rest = mkRest(H);
  const rpc = (name: string, args: unknown = {}) => rest(`rpc/${name}`, { method: "POST", body: JSON.stringify(args) });
  const modelWith = async (rs: ReturnType<typeof mkRest>, today: string) => {
    const [plants, status, trips] = await Promise.all([
      rs("plants?select=*&archived_on=is.null&order=name"),
      rs("rpc/plant_status", { method: "POST", body: JSON.stringify({ p_today: today }) }),
      rs(`plant_trips?select=id,depart,return_day,pause&return_day=gte.${addDays(today, -1)}&order=depart`),
    ]);
    return makeModel(plants, status, trips, today);
  };

  let body: Record<string, unknown> = {};
  if (req.method === "POST") try { body = await req.json(); } catch { /* tyhjä */ }

  // Koti-sovelluksen kasvikortti: haetaan käyttäjän omalla tunnuksella, joten näkyvyys ja oikeudet ovat samat kuin sivuilla
  if (req.method === "POST" && body.today === true) {
    const auth = req.headers.get("authorization") || "", ukey = req.headers.get("apikey") || publicKey(env);
    if (!/^Bearer\s+\S+$/.test(auth) || !ukey) return json({ error: "Kirjaudu sisään." }, 401);
    const ur = mkRest({ apikey: ukey, Authorization: auth, "Content-Type": "application/json" });
    try {
      const today = fiNow(now).date;
      const [m, done] = await Promise.all([modelWith(ur, today),
        ur(`plant_events?select=plant_id,kind&day=eq.${today}&kind=in.(kastelu,lannoitus)`)]);
      return json(todayView(m, done));
    } catch (e) {
      const st = (e as { status?: number }).status;
      if (st === 401 || st === 403) return json({ error: "Kirjaudu sisään." }, 401);
      throw e;
    }
  }
  const patchSub = (id: string, patch: Record<string, unknown>) =>
    rest(`push_subs?id=eq.${id}`, { method: "PATCH", body: JSON.stringify(patch), headers: { Prefer: "return=minimal" } });

  // Asetukset; VAPID-avaimet luodaan ensimmäisellä kerralla (yksityinen avain ei käy missään muualla kuin täällä ja tietokannassa)
  let cfg = await rpc("kasvit_server");
  if (!cfg.vapid_public) {
    const v = await generateVapid();
    await rpc("kasvit_set_vapid", { p_public: v.publicKey, p_private: v.privateJwk });
    cfg = await rpc("kasvit_server");
  }
  const vapid: Vapid = { publicKey: cfg.vapid_public, privateJwk: cfg.vapid_private, sub: VAPID_SUB };

  const model = (today: string) => modelWith(rest, today);
  type Sub = { id: string; endpoint: string; p256dh: string; auth: string; badge: boolean; fails: number };
  const deliver = async (s: Sub, m: Msg) => {
    const data = { ...m, badge: m.badge === undefined ? undefined : s.badge ? m.badge : null };
    const r = await sendPush(s, data, vapid, { ttl: m.tag === "kasvit-testi" ? 600 : 4 * 3600, topic: m.tag.replace(/-/g, "") }, f);
    if (r.status === 404 || r.status === 410) { await rest(`push_subs?id=eq.${s.id}`, { method: "DELETE", headers: { Prefer: "return=minimal" } }); return "poistettu"; }
    if (r.status >= 200 && r.status < 300) { await patchSub(s.id, { last_ok: new Date().toISOString(), fails: 0, last_error: null }); return "ok"; }
    s.fails = (s.fails || 0) + 1;
    await patchSub(s.id, { fails: s.fails, last_error: `${r.status} ${r.text}`.slice(0, 300) });
    return `virhe ${r.status}`;
  };

  const url = new URL(req.url);
  if (req.method === "GET") {
    const t = url.searchParams.get("t") || "";
    if (!same(t, cfg.cal_token)) return new Response("Not found", { status: 404, headers: CORS });
    const m = await model(fiNow(now).date);
    return new Response(icsFeed(m, 42, now), { headers: { ...CORS, "Content-Type": "text/calendar; charset=utf-8", "Cache-Control": "no-cache",
      "Content-Disposition": 'inline; filename="kasvit.ics"' } });
  }
  if (req.method !== "POST") return json({ error: "method" }, 405);

  // Testi-ilmoitus laitteelle
  if (typeof body.test === "string") {
    const rows = await rest(`push_subs?select=*&endpoint=eq.${encodeURIComponent(body.test)}`);
    const s = rows?.[0];
    if (!s) return json({ error: "Laitetta ei löydy. Salli ilmoitukset uudelleen." }, 404);
    if (s.last_test && now.getTime() - new Date(s.last_test).getTime() < 15000) return json({ error: "Odota hetki ennen uutta testiä." }, 429);
    await patchSub(s.id, { last_test: now.toISOString() });
    const res = await deliver(s, testMsg(await model(fiNow(now).date)));
    return json({ result: res }, res === "ok" ? 200 : 502);
  }

  // Ajastettu kierros (pg_cron) tai esikatselu
  if (body.run !== "cron" && body.run !== "preview") return json({ error: "tuntematon pyyntö" }, 400);
  if (!same(req.headers.get("x-kasvit-cron") || "", cfg.cron)) return json({ error: "ei oikeutta" }, 403);
  const at = body.run === "preview" && typeof body.at === "string" ? new Date(body.at) : now;
  const { date: today, time } = fiNow(at), nowM = minutesOf(time);
  const subs: (Sub & { morning: string; evening: string | null; last_morning: string | null; last_evening: string | null; device: string | null })[] =
    await rpc("kasvit_push_targets");
  if (body.run === "preview") {
    const m = await model(today);
    return json({ today, time, subs: subs.length, morning: morningMsgs(m, true), evening: eveningMsgs(m) });
  }
  if (!subs.length) return json({ today, time, subs: 0 });
  let m: Awaited<ReturnType<typeof model>> | null = null;
  const log: string[] = [];
  for (const s of subs) {
    const mo = minutesOf(s.morning), ev = s.evening ? minutesOf(s.evening) : null;
    const patch: Record<string, string> = {}, out: Msg[] = [];
    const wantMorning = s.last_morning !== today && nowM >= mo && nowM < mo + 180;
    const wantEvening = ev !== null && s.last_evening !== today && nowM >= ev && nowM < ev + 120;
    if (!wantMorning && !wantEvening) continue;
    m ??= await model(today);
    if (wantMorning) { patch.last_morning = today; out.push(...morningMsgs(m, ev === null)); }
    if (wantEvening) { patch.last_evening = today; out.push(...eveningMsgs(m)); }
    await patchSub(s.id, patch); // merkitään ensin, ettei päällekkäinen ajo lähetä kahdesti
    for (const msg of out) log.push(`${s.device || "laite"}: ${msg.title} → ${await deliver(s, msg).catch((e) => "virhe " + String(e).slice(0, 80))}`);
  }
  return json({ today, time, subs: subs.length, sent: log });
}
