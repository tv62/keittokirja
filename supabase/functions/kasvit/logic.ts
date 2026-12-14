// Kasvit: kastelulogiikka palvelimella (push-ilmoitukset ja kalenteri).
// Sama kuin kasvit.html:ssä (stateOf, renderHome:n Tänään-lista, forecast): muuta molempia yhdessä (ks. KASVIT.md).
// Päivät ovat "YYYY-MM-DD"-merkkijonoja; laskenta UTC-päivinä, joten kesäaika ei vaikuta.

export type Plant = {
  id: string; name: string; room?: string | null; archived_on?: string | null; water_tip?: string | null;
  water_summer: number; water_winter: number; water_adj?: number | string | null;
  near_heat?: boolean | null; window_dir?: string | null; window_dist?: string | null;
  fert_days?: number | null; fert_from: number; fert_to: number;
};
export type Status = { plant_id: string; water_due: string | null; last_water: string | null; fert_due: string | null };
export type Trip = { id: string; depart: string; return_day: string; pause?: boolean | null };
export type Msg = { tag: string; title: string; body: string; url: string; badge?: number };

const z2 = (n: number) => String(n).padStart(2, "0");
export const dateOf = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split("-").map(Number); return new Date(Date.UTC(y, m - 1, d)); };
export const isoOf = (d: Date) => `${d.getUTCFullYear()}-${z2(d.getUTCMonth() + 1)}-${z2(d.getUTCDate())}`;
export const addDays = (iso: string, n: number) => { const d = dateOf(iso); d.setUTCDate(d.getUTCDate() + n); return isoOf(d); };
export const diffDays = (a: string, b: string) => Math.round((dateOf(a).getTime() - dateOf(b).getTime()) / 864e5);
export const monthOf = (iso: string) => Number(iso.slice(5, 7));
const WD = ["su", "ma", "ti", "ke", "to", "pe", "la"];
export const dayShort = (iso: string) => { const d = dateOf(iso); return `${WD[d.getUTCDay()]} ${d.getUTCDate()}.${d.getUTCMonth() + 1}.`; };

// Suomen aika: { date: "2026-12-14", time: "08:05" }
export function fiNow(d = new Date()) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Helsinki", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const p: Record<string, string> = {};
  for (const x of f.formatToParts(d)) p[x.type] = x.value;
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour === "24" ? "00" : p.hour}:${p.minute}` };
}
export const minutesOf = (t: string) => { const [h, m] = t.slice(0, 5).split(":").map(Number); return h * 60 + m; };

// ---------- Kasteluväli (sama kaava kuin plant_status ja kasvit.html:n intervalOf) ----------
const T100 = [0, 100, 100, 67, 33, 0, 0, 0, 0, 33, 67, 100, 100];
const HEATING = [10, 11, 12, 1, 2, 3, 4], DARK = [11, 12, 1, 2];
export function intervalOf(p: Plant, mo: number) {
  const base = p.water_summer * 100 + (p.water_winter - p.water_summer) * T100[mo];
  const f1 = p.near_heat && HEATING.includes(mo) ? 80 : 100;
  const f2 = p.window_dist === "ikkunalla" && ["etelä", "länsi"].includes(p.window_dir || "") && mo >= 4 && mo <= 8 ? 85 : 100;
  const f3 = (p.window_dist === "kaukana" || p.window_dir === "pohjoinen") && DARK.includes(mo) ? 115 : 100;
  const num = base * f1 * f2 * f3 * Math.round(Number(p.water_adj ?? 1) * 100), den = 1e10;
  return Math.max(1, Math.floor((num + den / 2) / den));
}
export const inFert = (p: Plant, mo: number) => p.fert_from <= p.fert_to ? mo >= p.fert_from && mo <= p.fert_to : mo >= p.fert_from || mo <= p.fert_to;

export type Model = ReturnType<typeof makeModel>;
export function makeModel(plantsIn: Plant[], status: Status[], trips: Trip[], today: string) {
  const plants = plantsIn.filter((p) => !p.archived_on);
  const stat = new Map(status.map((s) => [s.plant_id, s]));

  // { due, now, late, fert } kuten kasvit.html:n stateOf
  function stateOf(p: Plant) {
    const s = stat.get(p.id);
    if (!s) return null;
    const due = s.water_due, now = !due || due <= today;
    return { s, due, now, late: due && due < today ? diffDays(today, due) : 0, fert: !!(s.fert_due && s.fert_due <= (due && due > today ? due : today)) };
  }

  // Tulevat kastelut päivään `until` asti: due = vuoro, pre = lähtöaamuna, dry = loman aikana kuivana, ret = kotiin tultua
  function forecast(p: Plant, until: string) {
    const s = stat.get(p.id);
    type Ev = { p: Plant; day: string; kind: string; fert: boolean; late?: number; orig?: string; dry?: number };
    if (!s || !s.water_due) return [] as Ev[];
    const out: Ev[] = [], iv = (d: string) => intervalOf(p, monthOf(d));
    let fn: string | null = s.fert_due || null;
    const add = (day: string, kind: string, x: Partial<Ev> = {}) => {
      let fert = false;
      if (kind !== "dry" && p.fert_days) {
        if (inFert(p, monthOf(day))) { if (!fn || day >= fn) { fert = true; fn = addDays(day, p.fert_days); } } else fn = null;
      }
      out.push({ p, day, kind, fert, ...x });
    };
    const ts = trips.filter((t) => t.return_day > today).sort((a, b) => a.depart.localeCompare(b.depart));
    let n = s.water_due < today ? today : s.water_due, late = s.water_due < today ? diffDays(today, s.water_due) : 0, guard = 0;
    const inTrip = (x: string) => ts.some((t) => t.depart <= until && x >= t.depart && x < t.return_day);
    while ((n <= until || inTrip(n)) && guard++ < 600) {
      const t = ts.find((t) => t.return_day > n);
      if (!t || n < t.depart) { add(n, "due", { late }); late = 0; n = addDays(n, iv(n)); continue; }
      let next = n;
      if (!(s.last_water && s.last_water >= t.depart) && t.depart >= today) { add(t.depart, "pre", { orig: n, late }); next = addDays(t.depart, iv(t.depart)); }
      late = 0;
      if (next < t.return_day) { add(next, "dry", { dry: diffDays(t.return_day, next) }); next = t.return_day; }
      if (next <= t.return_day) { add(t.return_day, "ret"); n = addDays(t.return_day, iv(t.return_day)); } else n = next;
    }
    return out.filter((e) => e.day <= until);
  }

  // Tänään-lista kuten kasvit.html:n renderHome: myöhässä ensin, lähtöpäivänä myös etukäteen kasteltavat
  function today_() {
    const list = plants.map((p) => ({ p, st: stateOf(p) })).filter((x) => x.st) as { p: Plant; st: NonNullable<ReturnType<typeof stateOf>> }[];
    const due: { p: Plant; late: number; nohist: boolean; fert: boolean; pre?: boolean }[] = list.filter((x) => x.st.now)
      .sort((a, b) => b.st.late - a.st.late || Number(!!a.st.due) - Number(!!b.st.due) || a.p.name.localeCompare(b.p.name, "fi"))
      .map((x) => ({ p: x.p, late: x.st.late, nohist: !x.st.due, fert: x.st.fert }));
    const tNow = trips.find((t) => t.depart <= today && t.return_day > today) || null;
    if (tNow && tNow.depart === today) for (const x of list) {
      if (x.st.now) continue;
      const e = forecast(x.p, today).find((e) => e.kind === "pre" && e.day === today);
      if (e) due.push({ p: x.p, late: 0, nohist: false, fert: x.st.fert || e.fert, pre: true });
    }
    return { due, trip: tNow, paused: !!(tNow && tNow.depart < today && tNow.pause), departToday: !!(tNow && tNow.depart === today),
      returnToday: trips.find((t) => t.return_day === today) || null };
  }

  // Huomenna alkava loma: lähtöaamuna kasteltavat (kuten lomasuunnittelijan "Ennen lähtöä")
  function tripTomorrow() {
    const t = trips.find((t) => t.depart === addDays(today, 1));
    if (!t) return null;
    const pre: Plant[] = [];
    for (const p of plants) {
      const s = stat.get(p.id);
      if (!s) continue;
      if (!s.water_due) { pre.push(p); continue; }
      if (forecast(p, t.depart).some((e) => e.kind === "pre" && e.day === t.depart)) pre.push(p);
    }
    return { t, pre };
  }
  return { plants, stat, today, trips, stateOf, forecast, todayList: today_, tripTomorrow };
}

// Koti-sovelluksen kasvikortti: Tänään-lista (sama kuin kasvit.html), tänään tehdyt ja käynnissä oleva tai seuraava loma.
// done = tämän päivän plant_events-rivit (kastelu, lannoitus).
export function todayView(m: Model, done: { plant_id: string; kind: string }[]) {
  const T = m.todayList(), byId = new Map(m.plants.map((p) => [p.id, p])), dm = new Map<string, string[]>();
  for (const e of done) {
    if (!byId.has(e.plant_id)) continue;
    const k = dm.get(e.plant_id) || [];
    if (!k.includes(e.kind)) k.push(e.kind);
    dm.set(e.plant_id, k);
  }
  const next = m.trips.filter((t) => t.return_day > m.today).sort((a, b) => a.depart.localeCompare(b.depart))[0] || null;
  return {
    today: m.today, plants: m.plants.length, paused: T.paused, departToday: T.departToday, returnToday: !!T.returnToday,
    trip: next ? { id: next.id, depart: next.depart, return_day: next.return_day, pause: next.pause !== false } : null,
    due: T.due.map((x) => ({ id: x.p.id, name: x.p.name, room: x.p.room || null, late: x.late, nohist: x.nohist, fert: x.fert,
      pre: !!x.pre, tip: x.p.water_tip || null })),
    done: [...dm].map(([id, kinds]) => ({ id, name: byId.get(id)!.name, kinds })).sort((a, b) => a.name.localeCompare(b.name, "fi")),
  };
}

// ---------- Ilmoitusten tekstit ----------
export const PAGE = "https://tv62.github.io/keittokirja/kasvit.html";
// Nimissä voi olla pilkku (esim. "Begonia, punainen"), joten listan erotin on piste
export const SEP = " · ";
const nameOf = (x: { p: Plant; late: number; nohist: boolean }) => x.p.name + (x.late ? ` (myöhässä ${x.late} pv)` : x.nohist ? " (ei merkintää)" : "");
const fertLine = (xs: { p: Plant; fert: boolean }[]) => { const f = xs.filter((x) => x.fert).map((x) => x.p.name); return f.length ? `\nLannoitevedellä: ${f.join(SEP)}` : ""; };

export function tripMsg(m: Model): Msg | null {
  const tt = m.tripTomorrow();
  if (!tt) return null;
  const names = tt.pre.map((p) => p.name);
  return { tag: "kasvit-loma", title: "Huomenna lomalle", url: `${PAGE}#/loma/${tt.t.id}`,
    body: (names.length ? `Kastele aamulla ennen lähtöä: ${names.join(SEP)}.` : "Aamulla ei tarvitse kastella mitään.")
      + " Katso lomasuunnitelmasta, mitkä pärjäävät ja mitkä tarvitsevat apua." };
}

// Aamu: päivän kastelut (ei mitään, jos lista on tyhjä tai muistutukset ovat loman takia tauolla)
export function morningMsgs(m: Model, withTrip: boolean): Msg[] {
  const out: Msg[] = [], T = m.todayList();
  if (!T.paused && T.due.length) {
    const title = T.departToday ? "Lähtöpäivä: kastele ennen lähtöä" : T.returnToday ? "Tervetuloa kotiin – kastele tänään" : "Kastele tänään";
    out.push({ tag: "kasvit", title, body: T.due.map(nameOf).join(SEP) + fertLine(T.due), badge: T.due.length,
      url: T.departToday && T.trip ? `${PAGE}#/loma/${T.trip.id}` : `${PAGE}#/` });
  }
  if (withTrip) { const t = tripMsg(m); if (t) out.push(t); }
  return out;
}

// Ilta: vielä kastelematta (ei lähtöpäivänä eikä tauolla) + huomenna alkava loma
export function eveningMsgs(m: Model): Msg[] {
  const out: Msg[] = [], T = m.todayList();
  if (!T.paused && !T.departToday && T.due.length)
    out.push({ tag: "kasvit", title: "Vielä kastelematta", body: T.due.map(nameOf).join(SEP) + fertLine(T.due), badge: T.due.length, url: `${PAGE}#/` });
  const t = tripMsg(m); if (t) out.push(t);
  return out;
}

export function testMsg(m: Model): Msg {
  const T = m.todayList();
  const body = T.paused ? "Ilmoitukset toimivat. Loman ajan muistutukset ovat tauolla."
    : T.due.length ? `Ilmoitukset toimivat. Tänään kasteltavana: ${T.due.map((x) => x.p.name).join(SEP)}.`
    : "Ilmoitukset toimivat. Tänään ei ole kasteltavaa.";
  return { tag: "kasvit-testi", title: "Kasvit", body, url: `${PAGE}#/`, badge: T.paused ? 0 : T.due.length };
}

// ---------- Kalenteri (.ics): koko päivän tapahtuma jokaiselle kastelupäivälle ----------
const icsEsc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
// Rivit katkaistaan 75 tavun kohdalta (RFC 5545), ei kesken monitavuista merkkiä
function fold(line: string) {
  const enc = new TextEncoder(), out: string[] = [];
  let cur = "", len = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    if (len + b > (out.length ? 74 : 75)) { out.push(cur); cur = ""; len = 0; }
    cur += ch; len += b;
  }
  out.push(cur);
  return out.join("\r\n ");
}
const ymd = (iso: string) => iso.replace(/-/g, "");
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");

export function icsFeed(m: Model, days = 42, now = new Date()) {
  const until = addDays(m.today, days), byDay = new Map<string, { name: string; kind: string; fert: boolean; late: number }[]>();
  for (const p of m.plants) for (const e of m.forecast(p, until)) {
    if (e.kind === "dry" || e.day < m.today) continue;
    if (!byDay.has(e.day)) byDay.set(e.day, []);
    byDay.get(e.day)!.push({ name: p.name, kind: e.kind, fert: e.fert, late: e.kind === "due" ? e.late || 0 : 0 });
  }
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Keittokirja//Kasvit//FI", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "X-WR-CALNAME:Kasvit", "X-WR-CALDESC:Huonekasvien kastelut (Kasvit-sivu)", "X-WR-TIMEZONE:Europe/Helsinki",
    "REFRESH-INTERVAL;VALUE=DURATION:PT1H", "X-PUBLISHED-TTL:PT1H"];
  for (const [day, xs] of [...byDay].sort((a, b) => a[0].localeCompare(b[0]))) {
    xs.sort((a, b) => b.late - a.late || a.name.localeCompare(b.name, "fi"));
    const kind = xs.some((x) => x.kind === "pre") ? "pre" : xs.some((x) => x.kind === "ret") ? "ret" : "due";
    const head = kind === "pre" ? "Kasvit: kastele ennen lähtöä" : kind === "ret" ? "Kasvit: kotiin tultua kastele" : "Kasvit: kastele";
    const summary = `${head}: ${xs.map((x) => x.name + (x.fert ? " (lannoite)" : "")).join(SEP)}`;
    const desc = xs.map((x) => `${x.name}${x.fert ? " – lannoitevedellä" : ""}${x.late ? ` – myöhässä ${x.late} pv` : ""}`).join("\n")
      + `\n\nMerkitse kastelut Kasvit-sivulla: ${PAGE}`;
    L.push("BEGIN:VEVENT", `UID:kasvit-${ymd(day)}@tv62.github.io`, `DTSTAMP:${stamp(now)}`, `DTSTART;VALUE=DATE:${ymd(day)}`,
      `DTEND;VALUE=DATE:${ymd(addDays(day, 1))}`, `SUMMARY:${icsEsc(summary)}`, `DESCRIPTION:${icsEsc(desc)}`, `URL:${PAGE}`,
      "TRANSP:TRANSPARENT", "END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.map(fold).join("\r\n") + "\r\n";
}
