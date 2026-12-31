# Kasvit – ohjeet Claudelle

Perheen huonekasvien kastelu- ja hoitosivu. Oma sivu samassa repossa ja samassa Supabase-projektissa kuin keittokirja
(ks. `CLAUDE.md`: julkinen repo, ei perheen dataa tänne; kasvien nimet ja tilanne kirjataan projektin dokumenttiin
`claude/tyon-tila.md`). Vastaa käyttäjälle suomeksi. **Päivitä tämä tiedosto samassa commitissa, kun muutat Kasvit-sivua,
sen tauluja tai sääntöjä.**

## Yleiskuva

- **Sivu:** https://tv62.github.io/keittokirja/kasvit.html (yksi tiedosto `kasvit.html`, HTML + CSS + vanilla JS, ei build-vaihetta).
- **Päätös 13.12.2026** (käyttäjän kysymys "erillinen vai keittokirjan alle"): oma sivu, yhteinen pohja. Kirjautuminen, jäsenet,
  osioiden näkyvyys, varmuuskopio ja herätys ovat keittokirjan kanssa yhteisiä; keittokirja.html ei kasva kasvien koodilla.
  Sama osoite (tv62.github.io), joten keittokirjasta avattaessa kirjautuminen on valmiina. Kotivalikon oma Kasvit-kuvake
  on iOS:ssä oma sovelluksensa, jossa kirjaudutaan kerran.
- **Myöhemmin ehkä kodin hallintapaneeli** (käyttäjä 13.12.2026, ei nyt), joka kokoaa päivän tehtävät. Se voi käyttää samaa RPC:tä
  `plant_status(p_today)` (kastelulogiikka on tietokannassa juuri siksi, että sitä voi käyttää muualta, myös tulevista ilmoituksista).
- **Osio `kasvit`**: admin piilottaa/näyttää sen keittokirjan Hallinta-sivulla (chippi "Kasvit"). Kotitalouden osio kuten
  viikkosuunnitelma ja pakastin: 13.12.2026 se piilotettiin jäseniltä, joilta viikko on piilotettu; uusi jäsen ei näe sitä oletuksena.
- **Kuvake** (oma piirros samalla tyylillä kuin keittokirjan pata): terrakottaruukku ja **tyylitelty punainen tulppaani** (varsi ja
  kaksi pyöreää lehteä). Käyttäjän pyyntö 13.12.2026: ensimmäisen version viisi suippoa lehteä muistuttivat hamppua; vaihtoehdoista
  A ruusu, B tulppaani ja C päivänkakkara käyttäjä valitsi B:n (ruusu oli välillä käytössä samana päivänä). Lähde `kasvit-kuvake.svg`
  (valkoinen tausta) → `kasvit-touch-icon.png` (180), `kasvit-192.png`, `kasvit-32.png`; otsikon logo `kasvi.svg` (ilman taustaa ja
  varjoa, viewBox rajattu; kapea, joten otsikossa 1,45em). Uudelleen: `rsvg-convert -w 1024 -h 1024 kasvit-kuvake.svg -o k.png` ja pienennys PIL:llä (LANCZOS).
  Viivakuvake `kasvi` (ruukku + kaksi lehteä) on myös keittokirjan `ICONS`issa (etusivun kortti, Hallinnan chippi).

## Käyttäjän päätökset (13.12.2026)

- **Koko perhe saa merkitä kastelut** (kaikki, joille osio näkyy, myös ilman muokkausoikeutta). Kasvien lisäys ja muokkaus sekä
  muut merkinnät (huomio, mullanvaihto, ongelma) vain muokkaajille.
- **Muistutus säilyy, kunnes se merkitään tehdyksi**: myöhässä oleva kastelu pysyy Tänään-listalla ("Kastele – myöhässä 4 pv",
  terrakottareunus) eikä katoa itsestään.
- **Ei tuplamerkintöjä** (käyttäjän toive 13.12.2026, "mitä jos painan uudestaan Kastelin tänään"): kun kasvi on jo kasteltu tänään
  (kuka tahansa perheestä), kasvin sivulla on Kastelin tänään -napin tilalla himmeä "✓ Kasteltu tänään", ja sama merkintä (kastelu,
  lannoitus tai kostea) samalle kasville ja päivälle tallentuu vain kerran, myös Muu päivä… -kautta ja toiselta laitteelta. Ylimääräinen
  painallus näyttää ilmoituksen "<kasvi> on jo merkitty kastelluksi tänään". Kaudella "Lannoitevedellä" jää näkyviin, kunnes lannoitus
  on merkitty: vain vedellä kastellun voi vielä merkitä lannoitetuksi (tallentaa pelkän lannoituksen).
- **Linkki keittokirjan etusivulle, helppo poistaa:** keittokirja.html:n lohko `KASVIT-LINKKI` (alku- ja loppumerkki kommentteina,
  `$("newHomeBtn").onclick`in jälkeen). Pois päältä `PLANT_LINK = false`; kokonaan pois poistamalla lohko. Lohko luo itse kortin,
  tyylinsä ja käärii `renderHome`n, joten muualle ei tarvitse koskea. Kasvit-osio `SECTIONS`issa ja kuvake `kasvi` jäävät.
- Vaiheistus (Clauden suunnitelma, käyttäjä hyväksyi "Aloitetaan tekeminen"): **vaihe 1 tehty 13.12.2026** (tämä). Vaihe 2 =
  kasvukuvat aikajanana, ongelmamerkinnät kuvin, kasteluvälin itsesäätö "multa kostea / rutikuiva" -palautteesta. **Vaihe 3
  (muistutukset puhelimeen ja kalenteriin) tehty 14.12.2026**, ks. Muistutukset; lähettäjäksi tuli GitHub Actionsin sijaan Supabase
  (pg_cron + Edge Function), koska Actionsin ajastus myöhästelee ja salainen avain olisi pitänyt viedä GitHubiin. Ks. backlog.

- **Kalenteri ja lomasuunnittelija (13.12.2026):** Claude Design -luonnoksesta "Kastelukalenteri ja lomasuunnittelu – luonnos"
  (A aikajana 3 vk, B kuukausi, C lomasuunnittelija) käyttäjä valitsi **B:n (kuukausi) ja lomasuunnittelijan**. Lasketut tulevat
  kastelut (ennuste) näkyvät kalenterissa; loma tallennetaan koko perheelle (taulu `plant_trips`).
- **Lomalla kukaan ei käy kastelemassa** (käyttäjän päätös 13.12.2026, "se pitää olla lähtökohtana"): suunnittelija ei tarjoa
  kastelijan käyntejä eikä viestiä kastelijalle. Kuivumassa oleville kasveille kasvikohtaiset keinot: siirto pois patterin läheltä /
  ikkunalaudalta laskettuna (kasteluväli ja jääkö kasvi vielä kuivaksi), muuten muovipussi, vesilanka tai vesipullo. Sarake
  `plant_trips.visits` jää tietokantaan tyhjänä (ei käytössä).

- **Kastelupäiviä harvakseltaan, ei joka päivälle** (käyttäjän päätös 31.12.2026): "joka päivä ei jaksaisi kastella", mutta kaikkien
  kasvien ei tarvitse osua samalle viikonpäivälle. Talvivälit on tasattu niin, että lopullinen väli marras–helmikuussa on 7, 14 tai 21
  päivää (`water_winter` valitaan patterikerroin huomioiden, esim. 9 × 0,8 → 7), jolloin samana päivänä kastellut pysyvät yhdessä. Päivän
  tai kahden heitto on hyväksyttävä. Uuden kasvin talviväli samaan rytmiin, jos laji sen kestää; kasvin tarve menee rytmin edelle.
  Keväällä välit lyhenevät eri tahtiin: tasaa uudelleen, jos päiviä kertyy taas paljon. Kiinteitä kastelupäiviä ei ole sovelluksessa.

## Kastelulogiikka (tietokannassa: `public.plant_status(p_today date)`)

Sama säännöstö on useassa paikassa: tietokannan funktiossa (laskee tämän päivän tilan), `kasvit.html`:n `intervalOf(p, kk)`issa
(kalenterin ja lomasuunnittelijan ennuste tuleville kuukausille; kokonaisluvuilla, jotta pyöristys on sama kuin tietokannassa,
testattu kaikilla kasveilla ja kuukausilla), `adjNotes()`issa (selitysteksti kasvin sivulla) ja `mark()`in välittömässä päivityksessä.
Jos muutat sääntöjä, muuta kaikki ja tämä kuvaus.

- Kasvilla kaksi kasteluväliä: **kesällä** (`water_summer`, touko–elo) ja **talvella** (`water_winter`, marras–helmi). Välikuukausina
  väliltä talven osuudella: maalis 0,67, huhti 0,33, syys 0,33, loka 0,67 (`WINTER_T`).
- Paikka: **patterin lähellä** (`near_heat`) lämmityskaudella loka–huhti ×0,8; **etelä- tai länsi-ikkunalla** (`window_dist =
  ikkunalla`) huhti–elo ×0,85; **kaukana ikkunasta tai pohjoisikkuna** marras–helmi ×1,15. Lopuksi `water_adj` (0,5–2, oletus 1;
  varattu itsesäädölle / Clauden säädölle). Pyöristys kokonaisiksi päiviksi, vähintään 1.
- **Seuraava kastelu** = viimeisin `kastelu` + väli (väli lasketaan tämän päivän kuukaudella). Ei kasteluja → `water_due` null =
  "Ei vielä kastelumerkintää" (näkyy Tänään-listalla).
- **"Multa vielä kostea"** (`kostea`-merkintä viimeisimmän kastelun jälkeen): muistutus siirtyy `max(2, round(väli / 4))` päivää
  merkinnästä (ei koskaan aiemmaksi kuin väli). Kerätään myös vaiheen 2 itsesäätöä varten.
- **Lannoitus** vain kaudella `fert_from`–`fert_to` (kuukaudet, oletus maalis–syys; myös vuodenvaihteen yli) ja jos `fert_days` on
  annettu. `fert_due` = viimeisin lannoitus + väli, ei ennen kauden alkua (ilman lannoituksia = tänään). **Lannoitetaan kasteluveden
  mukana**: Tänään-listalla kastelu muuttuu "Kastelin lannoitevedellä" -napiksi, kun `fert_due` ≤ tänään (Tulossa-listassa pilleri
  "lannoite", kun lannoitus osuu kastelupäivään). "Vain vettä" kirjaa pelkän kastelun. Kauden ulkopuolella "Talvitauko – lannoitus
  jatkuu maaliskuussa".
- Palauttaa: plant_id, name, room, season (talvi/kevät/kesä/syksy), water_every, last_water, last_moist, water_due, last_fert,
  fert_due. Vain poistumattomat kasvit (`archived_on` null). Security invoker (RLS), vain authenticated.

## Ennuste ja loma (`forecast(p, until, trips)`, kasvit.html)

- Tulevat kastelut: ensimmäinen = `water_due` (myöhässä → tänään), sitten + `intervalOf(p, kastelupäivän kuukausi)`. Lannoitus
  merkitään kastelulle, kun se on kaudella ja `fert_due` (sitten + `fert_days`) on tullut; kauden ulkopuolella laskuri nollautuu (kauden
  ensimmäinen kastelu on lannoitevedellä, kuten tietokannassa).
- **Loma** (lähtö D, paluu R): jos vuoro osuisi päivälle D…R−1, kasvi kastellaan **lähtöaamuna** (`pre`, `orig` = alkuperäinen vuoro;
  ei, jos se on jo kasteltu lähtöpäivänä). Jos seuraava vuoro on silti ennen paluuta, se on `dry` (`dry` = päiviä kuivana ennen
  paluuta; kukaan ei kastele lomalla). Jos multa ehtii kuivua tai vuoro on paluupäivänä, `ret` = kastele kotiin tultua. Vuoro, joka
  osuu lomalle, tuottaa lähtöpäivän kastelun, vaikka se olisi `until`-päivän jälkeen (lähtöpäivän Tänään-lista ja kalenterin reuna).
- **Keinot** `helpFor(p, t, kuivana, lomat)` → { iv, tips, left }: `movedPlant(p)` = pois patterin läheltä ja ikkunalaudalta; jos väli
  pitenee (lämmityskausi tai aurinkoinen ikkunalauta), ennuste lasketaan siirretylle ("kasteluväli pitenee 6 → 7 pv, kuivana vielä 1 pv"
  / "pärjää paluuseen"). Jäljelle 1 pv → "Yksi päivä yli kasteluvälin ei yleensä haittaa…", enemmän → muovipussi / vesilanka / vesipullo.
- Kasvit ilman kastelumerkintää eivät ole ennusteessa; lomasuunnittelijassa ne ovat "Ennen lähtöä" -listalla ("tunnustele multaa").

## Muistutukset (vaihe 3, 14.12.2026)

Käyttäjän kysymys: "ilmoitus mahdollisimman helposti näkyvillä puhelimessa, paras olisi kiinteä ilmoitus lukitulla näytöllä" + "kastelupäivät
jaettavaan kalenteriin koko perheelle". Clauden spesifikaatio (kiinteää ilmoitusta verkkosivu ei voi tehdä; lähimmät keinot alla), käyttäjä:
**"Tehdään nämä kaikki."**

- **Push-ilmoitus aamulla** (oletus klo 8.00, laitekohtaisesti 5–12 puolen tunnin välein): "Kastele tänään" + kasvit (myöhässä, ei merkintää)
  ja rivi "Lannoitevedellä: …"; lähtöpäivänä "Lähtöpäivä: kastele ennen lähtöä" (avaa lomasuunnittelijan), paluupäivänä "Tervetuloa kotiin –
  kastele tänään". **Ei mitään, jos ei ole kasteltavaa** tai loma on käynnissä ja muistutukset tauolla (`pause`).
- **Iltamuistutus** (oletus klo 19.00, 15–23 tai "Ei iltamuistutusta"): "Vielä kastelematta", jos jotain jäi (ei lähtöpäivänä eikä tauolla).
  **Lomaa edeltävänä iltana** "Huomenna lomalle: kastele aamulla ennen lähtöä: …" (iltamuistutuksen mukana; jos ilta on pois, aamun mukana).
- **Numero Kasvit-kuvakkeessa** (Badging API, ruutu laitekohtaisesti): kasteltavien määrä. Asetetaan aamun/illan ilmoituksesta (service worker)
  ja aina, kun Kasvit avataan (`setBadge(badgeCount())` etusivulla ja muistutussivulla, sama lista kuin Tänään; tauolla 0). Toisen perheenjäsenen
  kastelu päivittää numeron vasta, kun sovellus avataan tai tulee seuraava ilmoitus.
- **Tilattava kalenteri** (koko perhe, kukin tilaa omaan puhelimeensa): tulevat kastelut 6 viikolta koko päivän tapahtumina "Kasvit: kastele:
  A · B (lannoite)", lähtöpäivä "Kasvit: kastele ennen lähtöä: …", paluupäivä "Kasvit: kotiin tultua kastele: …" (lomapäivät `dry` jätetään pois).
  Kuvaus listaa kasvit, linkki sivulle. `TRANSP:TRANSPARENT` (ei näy varattuna), `REFRESH-INTERVAL` 1 h (iPhone päättää itse, yleensä tunneittain
  tai harvemmin). Osoitteessa salainen avain `t`; admin voi vaihtaa sen ("Vaihda kalenterin osoite"), jolloin vanhat tilaukset lakkaavat.
- **Rajoitukset (kerrottu käyttäjälle):** iPhonessa ilmoitukset toimivat vain Koti-valikkoon lisätyssä sovelluksessa (iOS 16.4+), lupa
  pyydetään napautuksesta; Safari ei salli näkymättömiä viestejä, joten jokainen push näyttää ilmoituksen (siksi ei "nollaa numero" -pushia).
  Kiinteää lukitusnäytön ilmoitusta (Live Activity) verkkosivu ei voi tehdä.

**Toteutus**

- `kasvit.webmanifest` (name Kasvit, standalone, kuvakkeet) ja `sw.js` (repon juuressa; ei fetch-käsittelijää = ei välimuistia): `push` →
  `showNotification(title, { body, tag, icon, data.url })` + `setAppBadge(badge)` / `clearAppBadge()` (jos `badge` on viestissä; null = numero
  pois käytöstä laitteella); `notificationclick` → olemassa olevaan Kasvit-ikkunaan `postMessage({ go: "#/…" })` (sivu kutsuu `go`), muuten
  `openWindow(url)`. Sama `tag` korvaa edellisen ilmoituksen (aamu ja ilta = "kasvit", loma "kasvit-loma", testi "kasvit-testi").
- **Sivu** (kasvit.html, osio ennen "Ennuste"): `#/muistutukset` = `notifyView` (`openNotify` → `renderNotify`), linkit `data-gonotify` etusivulla
  (`#notifyLink`, kuvake `kello`) ja kalenterin alla. Tilat: ladataan; iPhone/iPad Safarissa (ei `standalone()`) ohje "Lisää Koti-valikkoon"; ei
  tukea; lupa estetty (ohje Asetuksiin); ei tilattu → "Salli ilmoitukset tähän laitteeseen"; tilattu → aamu `#nMorning`, ilta `#nEvening`,
  numero `#nBadge` (tallentuvat heti, `saveNotifySettings` → RPC `push_settings`; numero-valinta myös `localStorage` `kasvit_numero`), "Lähetä
  testi-ilmoitus" (POST `{ test: endpoint }` funktiolle) ja "Lopeta ilmoitukset tässä laitteessa". Kalenterikortti (15.12.2026): **Koti-valikon
  sovelluksessa (iOS + `standalone()`) ei webcal-nappia**, koska siellä `webcal://` ei avannut Kalenteria (tilaus ei mennyt perille: lokeissa ei
  yhtään iPhonen kalenterihakua); tilalla ohje `calSteps` (Kopioi osoite → Kalenteri-appi → Kalenterit → Lisää kalenteri → Lisää tilattu
  kalenteri → liitä, Tilaa, Lisää) ja "Kopioi osoite" (https). Safarissa ja koneella "Tilaa kalenteri" on oikea linkki `<a id="calSub"
  href="webcal://…">` (ei `location.href`), iOS:llä alla sama ohje varalle. Adminille "Vaihda kalenterin osoite". `notifyAct(on/off/test/copy/calreset)`.
  **Vianetsintä:** onko iPhone hakenut kalenterin, näkyy Supabasen lokeista (`query_logs`: `function_edge_logs`, `GET` ja `kasvit?t=`,
  user agent `iOS/… dataaccessd`); ei hakuja = tilaus ei ole onnistunut. Avainta ei kirjoiteta lokikyselyn tuloksesta mihinkään. Tilaus: `swReg()` →
  `pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: kasvit_vapid() })` → RPC `push_subscribe` (endpoint, p256dh, auth,
  laitteen nimi `deviceName()`); `openNotify` tallentaa tilauksen uudelleen, jos se puuttuu kannasta. `loadAll`in jälkeen service worker
  rekisteröidään, jos lupa on jo annettu (Koti-valikon sovellus).
- **Tietokanta** (migraatiot `kasvit_muistutukset`, `kasvit_ajastus_laajennukset`, `kasvit_muistutus_ajastus`, `pg_net_extensions_skeemaan`):
  - `public.push_subs`: id, email (tilaaja), endpoint (uniikki, https, ≤ 1000), p256dh, auth, device (≤ 80), morning (time, oletus 08:00), evening
    (time, oletus 19:00, null = ei iltaa), badge (bool, oletus true), last_morning, last_evening (date: lähetetty tänään), last_test, last_ok, fails,
    last_error (≤ 300), created_at, updated_at (trigger). **RLS päällä ilman sääntöjä ja kaikki oikeudet pois** anonilta ja authenticatedilta: sivu
    käyttää vain RPC:itä, Edge Function palvelinavainta (advisorin INFO "RLS enabled no policy" on tarkoituksellinen).
  - `private.kasvit_cfg` (yksi rivi): cal_token (kalenterin avain), cron_secret (pg_cronin otsake), vapid_public, vapid_private (JWK). **VAPID-avaimet
    loi Edge Function itse** ensimmäisellä kutsulla (`kasvit_set_vapid` asettaa vain, jos tyhjä), joten yksityinen avain ei ole kulkenut Clauden
    kautta. Älä tulosta näitä arvoja.
  - RPC:t (security definer, `can_see('kasvit')`): `push_subscribe(p_endpoint, p_p256dh, p_auth, p_device)` (päivittää saman endpointin; jos
    aamun/illan aika on jo ohi, tämä päivä merkitään lähetetyksi, ettei heti tule vanhaa muistutusta) → { morning, evening, badge };
    `push_get(p_endpoint)`, `push_settings(p_endpoint, p_morning 05–12, p_evening null tai 15–23, p_badge)`, `push_unsubscribe(p_endpoint)`,
    `kasvit_vapid()` (julkinen avain), `kasvit_cal_token()`, `kasvit_cal_reset()` (vain admin). Vain service_role: `kasvit_server()` (asetukset),
    `kasvit_set_vapid(p_public, p_private)`, `kasvit_push_targets()` (tilaukset jäseniltä, joille Kasvit yhä näkyy). `private.fi_now()` = Helsingin aika.
  - **Ajastus:** pg_cron-tehtävä `kasvit-muistutus` `*/10 * * * *` → `net.http_post` funktiolle `{ "run": "cron" }` otsakkeella `x-kasvit-cron`
    (arvo `private.kasvit_cfg`istä). pg_net on skeemassa `extensions`, funktiot `net.*`.
  - `push_subs` ei ole varmuuskopiossa (laitteet tilaavat uudelleen).
- **Edge Function `kasvit`** (`supabase/functions/kasvit/`, verify_jwt **pois**: jokainen reitti tarkistaa oikeuden itse; julkaisu
  `deploy_edge_function` kaikilla neljällä tiedostolla): `index.ts` (Deno.serve), `server.ts` `handle(req, env, fetch, now)`, `webpush.ts`
  (Web Push ilman kirjastoja: VAPID ES256 -JWT RFC 8292, aes128gcm-salaus RFC 8291, WebCrypto), `logic.ts` (kastelulogiikka). Reitit:
  - `GET ?t=<avain>` → kalenteri `text/calendar` (väärä avain 404).
  - `POST { run: "cron" }` + otsake → jokaiselle tilaukselle: aamu ikkunassa [aamu, +3 h), jos `last_morning` ≠ tänään; ilta [ilta, +2 h), jos
    `last_evening` ≠ tänään. Rivi merkitään (PATCH) ennen lähetystä, joten päällekkäinen ajo ei lähetä kahdesti; myöhästynyttä ei lähetetä
    ikkunan jälkeen. Vastaus 404/410 → tilaus poistetaan; 2xx → `last_ok`, `fails` 0; muu → `fails` + 1 ja `last_error`. TTL 4 h, `Topic` = tag ilman viivoja.
  - `POST { run: "preview", at? }` + otsake → samat viestit lähettämättä (tarkistukseen).
  - `POST { test: endpoint }` → testi-ilmoitus (endpoint on tunniste; enintään kerran 15 s:ssa, tuntematon 404).
  - `POST { today: true }` + käyttäjän `Authorization: Bearer <access_token>` ja `apikey` (14.12.2026, Koti-sovellus) → `todayView(m, tänään
    tehdyt)` = Tänään-lista, tehdyt, tauko, lähtö- ja paluupäivä ja käynnissä oleva tai seuraava loma. Haut tehdään **käyttäjän tunnuksella**
    (`mkRest`), joten RLS rajaa kuten sivuilla; ilman tunnusta tai PostgRESTin 401/403 → 401. Käsitellään ennen palvelinavaimen asetuksia. Ks. KOTI.md.
  - Palvelinavain ympäristöstä (`SUPABASE_SECRET_KEYS` tai `SUPABASE_SERVICE_ROLE_KEY`), ei funktion omia salaisuuksia.
- **`logic.ts` on kopio sivun logiikasta** (käytössä myös Koti-sovelluksen kasvikortissa `today`-reitin kautta): `intervalOf`, `stateOf`, `forecast` (loma: pre/dry/ret) ja Tänään-lista (`renderHome`: järjestys,
  lähtöpäivän etukäteen kasteltavat, tauko) sekä lomasuunnittelijan "Ennen lähtöä". **Kun muutat näitä kasvit.html:ssä, muuta myös `logic.ts`
  ja julkaise funktio uudelleen** (ja päinvastoin). Listan erotin " · ", koska kasvin nimessä voi olla pilkku.
- **Tarkistus tuotannossa:** esikatselu `select net.http_post(url := '…/functions/v1/kasvit', headers := jsonb_build_object('Content-Type',
  'application/json', 'x-kasvit-cron', (select cron_secret from private.kasvit_cfg where id = 1)), body := '{"run":"preview","at":"2026-12-15T17:05:00Z"}')`
  → hetken päästä `select status_code, content from net._http_response where id = <id>`. Ajot: `cron.job_run_details`. Tilaukset: `push_subs`
  (ei endpointeja käyttäjälle).

## Tietokanta

| Taulu | Sarakkeet |
|---|---|
| `plants` | id, name (1–60), species (laji suomeksi), latin, room (huone), spot (paikka huoneessa), window_dir (`etelä`/`länsi`/`itä`/`pohjoinen`, null = ei tiedossa), window_dist (`ikkunalla`/`lähellä` = 1–2 m/`kaukana`), near_heat (bool), water_summer + water_winter (1–120 pv), water_adj (0,5–2), water_tip (≤ 160, näkyy Tänään-rivillä), fert_days (7–180, null = ei lannoiteta), fert_from + fert_to (kuukaudet 1–12), fert_note (lannoite ja annos ≤ 200), toxic (`ei`/`lievä`/`myrkyllinen`, null = ei tiedossa), care (hoito-ohje ≤ 4000, `- `-rivit luetteloksi), notes (omat ≤ 1000), acquired_on, image_path (`kasvit/<uuid>.jpg`), archived_on (poistui: kuoli / annettiin pois; palautettavissa), created_by, created_at, updated_at (trigger `touch_updated_at`) |
| `plant_events` | id, plant_id (FK plants, on delete cascade), kind (`kastelu`/`lannoitus`/`kostea`/`multa` = mullanvaihto/`huomio`/`ongelma`/`neuvo` = Clauden neuvo/`kuva`), day (oletus Helsingin päivä), note (≤ 4000), image_path, created_by, created_at. Indeksi (plant_id, kind, day desc). |
| `plant_trips` | lomat (13.12.2026): id, depart (lähtöpäivä), return_day (paluupäivä, > depart, enintään +120 pv), visits (date[], ei käytössä: kukaan ei käy kastelemassa; check lähdön ja paluun välissä, `private.dates_between`, enintään 20), pause (bool, oletus true: Tänään-lista ja keittokirjan kortti eivät muistuta lomapäivinä), note (≤ 300, ei vielä käytössä), created_by, created_at, updated_at (trigger). Indeksi return_day. |

- **RLS:** lukeminen `can_see('kasvit')`. `plants` kirjoitus `can_edit()`. `plant_events` insert ja delete: `can_edit()` TAI
  (`can_see('kasvit')` ja kind ∈ kastelu, lannoitus, kostea) = koko perhe merkitsee ja perii; update vain `can_edit()`.
  Migraatiot `plants` ja `plants_moist_check` (13.12.2026). Testattu SQL-lohkolla (muokkaaja, lukija, piilotettu).
  `plant_trips`: lukeminen `can_see('kasvit')`, kirjoitus `can_edit()` (migraatio `plant_trips`, testattu: käynti paluupäivänä ja
  lähtö = paluu hylätään, lukija ei lisää, piilotettu ei näe).
- **Storage:** sama yksityinen bucket `recipe-images`, kansio `kasvit/`: kuva 960×1200 (4:5 pystykuva, keskeltä rajattu) ja
  `-pk.jpg` 240×300. Metatiedot (sijainti, laite, aika) jäävät pois, koska kuva tallennetaan canvasilta uutena JPEGinä (testattu 13.12.2026). Lukusääntö "family read recipe images": `kasvit/`-polut vain `can_see('kasvit')`. Kuvat lisää muokkaaja
  sivulla (Claude ei voi ladata Storageen).
- **Varmuuskopio:** `plants`, `plant_events` ja `plant_trips` ovat `varmuuskopioi.py`:n `TABLES`issa (13.12.2026); kuvat tulevat bucketin mukana.
- Muistutusten taulut ja RPC:t: ks. Muistutukset.

## Clauden työtavat

- **Uusi kasvi kuvasta** (kuten viinit etiketeistä): käyttäjä lähettää kuvan ja kertoo paikan (huone, ikkuna, patteri) → tunnista laji
  (kerro varmuus; jos epävarma, kysy tai anna 2–3 vaihtoehtoa) ja lisää `execute_sql`:llä rivi `plants`: name (käyttäjän nimi tai laji),
  species, latin, room, spot, window_dir, window_dist, near_heat, water_summer + water_winter (lajin tarpeen ja paikan mukaan, Suomen
  oloissa: talvella valoa vähän, sisäilma kuiva), water_tip (lyhyt, esim. "Kun pinta on 2–3 cm kuiva."), fert_days + fert_from/fert_to +
  fert_note, toxic (lapsille ja lemmikeille; perheessä on vauva), care (hoito-ohje omin sanoin: valo, kastelu, kosteus, mullanvaihto,
  erityistä; `- `-rivit). Kysy, milloin kasvi on viimeksi kasteltu, ja lisää se `plant_events`iin (`kind = 'kastelu'`), muuten se näkyy
  "Ei vielä kastelumerkintää". Kuvan käyttäjä lisää sivulla (Muokkaa kasvia → Lisää kuva). Älä kopioi tekstiä verkkosivuilta.
- **Apua ongelmaan** ("katso peikonlehti, lehdet kellastuvat" + kuva): hae kasvi ja sen historia (`plants`, `plant_events` uusin ensin,
  `plant_status(current_date)`), arvioi syy historian (kastelutiheys, kostea-merkinnät, paikka, vuodenaika, mullanvaihto) ja kuvan
  perusteella, vastaa käyttäjälle ja **kirjaa neuvo** `plant_events`iin (`kind = 'neuvo'`, note = lyhyt neuvo omin sanoin, `- `-rivit).
  Jos neuvo muuttaa hoitoa, päivitä kasvin kentät (esim. water_winter, window_dist, care) ja kerro mitä muutit. Ongelman
  kuvauksen voi kirjata myös `kind = 'ongelma'`.
- **Muistutukset:** jos käyttäjä kertoo, ettei ilmoitus tullut, katso `push_subs` (last_morning, last_ok, fails, last_error) ja
  `cron.job_run_details` sekä esikatselu (ks. Muistutukset → Tarkistus). Älä näytä käyttäjälle tai kirjoita repoon `private.kasvit_cfg`:n arvoja.
- **Koti-sovellus** (koti.html, KOTI.md) näyttää kasteltavat ja antaa kastella ✓-napilla; Kodista tultaessa yläpalkissa on "Koti"-linkki
  (`#kotiLink`, `sessionStorage kv_koti`; Keittokirja-linkki `kv_kk`, viimeisin lähde voittaa).
- **Lepokausi** (esim. amaryllis syys–marraskuussa): sovellus ei vielä keskeytä yksittäisen kasvin muistutuksia. Kun käyttäjä pyytää,
  aseta väliaikaisesti pitkä talviväli tai kerro, että "Multa vielä kostea" siirtää muistutusta; kirjaa muutos `neuvo`-merkinnäksi.

## Sivun rakenne (kasvit.html)

- Näkymät `VIEWS`: `loadView`, `authView`, `noAccessView` (osio piilotettu), `homeView`, `calView`, `tripView`, `notifyView`, `plantView`, `editView`.
  Osoitteet: `#/` etusivu, `#/kalenteri` ja `#/kalenteri/<YYYY-MM>` kalenteri, `#/loma` (tuleva loma tai uusi), `#/loma/uusi`,
  `#/loma/<id>` lomasuunnittelija, `#/muistutukset` muistutukset (ilmoitukset ja kalenteri), `#/kasvi/<id>` kasvi, `#/kasvi/<id>/muokkaa` ja `#/uusi` lomake (vain muokkaaja; muuten etusivulle).
  Etusivun ja kalenterin yläosassa `.seg` "Tänään | Kalenteri" (`data-gocal` / `data-gohome`, vaihto korvaa historiarivin).
  `go(hash, {replace})` + `back(fallback)` + `history.state.d` kuten keittokirjassa, vierityskohta `history.state.y`.
  Yläpalkki: etusivulla logo + "Kasvit" ja keittokirjasta tultaessa (`document.referrer` → `sessionStorage kv_kk`) oikealla
  `#kkLink` "Keittokirja" (etusivu ja kalenteri); alasivuilla `#hBack` "← Kasvit" / "← Peruuta" / "← Takaisin" (lomasuunnittelija) ja
  pieni logo (`body.sub`).
- Data `loadData()`: `plants` (kaikki), RPC `plant_status(today)` → `stat`, tämän päivän `kastelu/lannoitus/kostea` → `doneToday`,
  `plant_trips` (paluu enintään 120 pv sitten tai myöhemmin) → `trips`.
  `refresh(force)` enintään 15 s välein (näkyviin palatessa, päivän vaihtuessa minuutin tarkistuksella), avoimen kasvin historia
  haetaan samalla uudelleen. Hoitohistoria `hist` (Map) haetaan kasvin sivulla (300 uusinta).
- **Etusivu** `renderHome()`: vuodenaikakortti `SEASON_NOTE[kk]` (Suomen vuodenajat), **Tänään** (`stateOf(p)` → { due, now, late,
  fert }; järjestys: eniten myöhässä, ilman merkintää, nimi) rivinä `taskHtml`: nimi · huone, tila, vinkki ja napit
  `data-water` (+ `data-fert` 1 = kastelu + lannoitus), "Vain vettä", `data-moist`. **Tehty tänään** (kaikkien merkinnät, `data-undo`
  = poista kasvin tämän päivän merkinnät). **Tulossa** 7 pv päiväriveinä. **Kasvit** huoneittain (`plantRow`, huoneen nimi
  Georgia-kursiivilla, "Muut" viimeisenä). Muokkaajalle "+ Lisää kasvi" ja vihje Claudesta. **Poistuneet kasvit** `<details>`.
  **Loma etusivulla:** `#homeTrip` = `tripCardHtml()` (loma alkaa 30 pv sisällä tai on käynnissä: "Loma la 19.12.–su 27.12." +
  "5 kastellaan lähtöaamuna · 2 tarvitsee apua · kastelija käy" → `#/loma/<id>`), muuten `#tripLink` "Lomalle lähdössä? Suunnittele
  kastelut ›". **Lähtöpäivänä** Tänään-listalle lisätään kasvit, joiden ennusteessa on `pre` tänään ("Lähtöpäivä: kastele etukäteen
  (vuoro olisi su 20.12.)", `taskHtml(p, st, pre)`). **Lomapäivinä** (lähtö < tänään < paluu, `pause`) lista on `.awaybar` "Lomalla,
  paluu su 27.12. · Kastelumuistutukset ovat tauolla" (+ "Kastelija käy tänään") ja `data-showaway` "Näytä kastelut (N)" (`showAway`).
- `mark(pid, kinds, btn, day)`: ensin haku `plant_events` (sama kasvi, päivä ja laji) ja jo tallennetut lajit pois `kinds`istä; jos
  mitään ei jää, ilmoitus "on jo merkitty …" + `refresh(true)` (tila toisen laitteen merkinnästä). Sitten insert → `doneToday`, välitön tilan päivitys (samat säännöt) ja `hist`, ilmoitus + Kumoa
  (`removeEvents`), sitten `refresh(true)`. Kumoa-ilmoitus `toast(teksti, virhe, ms, undo)` kuten keittokirjassa (`UNDO_MS` 8 s).
- **Kasvin sivu** `renderPlant(p)`: kuva (4:5, max 360 px; iPadilla vasemmalla), nimi, laji · *latin*, paikka `.pplace` (huone · paikka
  omalla rivillään, alla harmaana ikkuna, etäisyys ja patteri; rivittyy, ei `nowrap`ia: 13.12.2026 pitkä paikka levensi sivun iPhonessa), myrkyllisyys
  (`TOX_TXT`), kortti Kastelu (tila, viimeksi, "Väli nyt 11 pv (talviväli, patterin lähellä tiheämmin) · kesällä 7, talvella 14",
  napit Kastelin tänään / Lannoitevedellä (kaudella; piilossa, kun lannoitettu tänään), kasteltuna (`wToday` = `last_water` tänään
  tai `doneToday`ssa kastelu) Kastelin tänään -napin tilalla `button.sec.wdone[disabled]` "✓ Kasteltu tänään", alla omalla rivillään `.tlinks` Multa vielä kostea (kun kasteltava) / Muu päivä… =
  `#odDate` + `#odFert`) ja
  Lannoitus, hoito-ohje ja muistiinpanot (`richText`: kappaleet ja `- `-luettelot), **Hoitohistoria** (`EV` = kuvake ja nimi lajeittain;
  ✕ = poisto + Kumoa, perheelle vain kastelu/lannoitus/kostea), muokkaajalle "+ Merkintä" (`newEv`: huomio / mullanvaihto / ongelma,
  päivä, teksti), ohje "Voiko kasvi huonosti? Kerro Claudelle…", Muokkaa kasvia. Poistuneella kasvilla palkki + Palauta.
- **Kalenteri** `openCal(ym)` → `renderCal()`: lomakortti tai "Lomalle lähdössä?", kuukauden nimi ja ‹ › (`data-calnav` −1 / 1 / 0 =
  tämä kuukausi), ruudukko ma–su (`.calgrid`, 5–6 viikkoa, `.cday[data-cday]`: `out` muu kuukausi, `past`, `today`, `away` = lähtö…paluu−1
  keltaisella, `ret` = paluupäivä vihreällä, `sel`) ja päivän merkki `.bd` (eri kasvien määrä; tärkein laji `KPRIO`: dry "!2" punainen,
  pre terrakotta, ret/due sininen rengas (`late` = myöhässä), done sininen). Menneet kastelut `loadCalHist(alku, loppu)` →
  `calHist` (kastelu + lannoitus, tyhjennetään `refresh`issä), tulevat `forecast`ista (`dayItems`). Valitun päivän lista `.dayp` (`itemTxt`:
  "Kasteltu lannoitevedellä", "Myöhässä 1 pv", "Kastele etukäteen (vuoro olisi su 20.12.)", "Vuoro lomalla · kuivana 2 pv ennen
  paluuta", "Kastele kotiin tultua"), nimi avaa kasvin, tänään-riveillä Kastelin-nappi (`mark`).
- **Lomasuunnittelija** `openTrip(arg)` → `renderTrip()`, luonnos `draft` ({ id, depart, return_day, visits: [], pause }; uusi: lähtö
  tänään + 7, paluu + 7), tallennettu tila `tripSaved` (`tripKey`: päivät ja pause). `tripPlan(t)` → { G: pre, dry (+ `helpFor`), ok,
  nohist, ret }. Näkymä: päivät `#tDep` / `#tRet` (lähdön siirto pitää loman pituuden), "Lähtökohta: kukaan ei käy kastelemassa loman
  aikana.", ruudut (kastele lähtöaamuna · pärjää · tarvitsee apua), ryhmät `.tgrp`: Ennen lähtöä (rastit vain näytöllä), Tarvitsevat
  apua (rivillä "pärjää 6 pv, loma 8 yötä: kuivana 2 pv ennen paluuta" ja keinot `ul.ttips`), Pärjäävät ("älä kastele etukäteen"),
  Paluupäivänä, Muista myös (kasvivalot ajastimelle, jos jonkin kasvin paikassa lukee "kasvivalo"; suojaruukut; kasvit lähekkäin;
  vähintään 15 °C), `#tPause`. Tallenna (muokkaaja; "Tallennettu" kun ei muutoksia; `visits` aina tyhjä) ja Poista loma (toinen
  napautus, Kumoa palauttaa samalla id:llä). Lukija näkee suunnitelman.
- **Keittokirjan kortti** (KASVIT-LINKKI): lomapäivinä (`pause`) "Lomalla 27.12. asti, muistutukset tauolla" kasteltavien tilalla.
- **Lomake** `openEdit(p)`: kuva (`pf_file` → keskeltä 4:5 → `uploadPic` kansioon `kasvit/`; vanha poistetaan onnistuneen
  tallennuksen jälkeen), nimi, laji, latin, huone (+ olemassa olevat huoneet chippeinä), paikka, ikkunan suunta ja etäisyys (chipit),
  patteri, kasteluvälit, vinkki, lannoitus (ruutu, väli, kausi kuukausina, lannoite), myrkyllisyys, hoito-ohje, muistiinpanot, hankittu.
  Tallenna-palkki alareunassa; tallentamattomat muutokset kysytään (Peruuta, takaisin-ele: `formState`/`edSnap`). Muokkauksen
  jälkeen `back()` kasvin sivulle, uuden jälkeen kasvin sivu korvaa lomakkeen. Alaosassa "Kasvi poistui" (`archived_on`, Kumoa) ja
  "Poista kasvi ja sen historia" (toinen napautus vahvistaa 5 s sisällä).
- **Pitkät tekstit:** `body { overflow-wrap: break-word }` ja chipeissä `max-width: 100%; overflow-wrap: anywhere`, jotta pitkä nimi, huone,
  sana tai osoite ei levennä sivua. Älä käytä `white-space: nowrap` käyttäjän kirjoittamalle tekstille.
- **Päivämääräkentät** (13.12.2026, käyttäjä: "syöttökentät ei menisi päällekkäin"): `input[type=date]` saa `appearance: none`,
  `box-sizing: border-box`, `min-width: 0` ja `min-height: 46px` (arvo vasemmalle, `::-webkit-date-and-time-value` ei litisty tyhjänä).
  Syy: iPhonen WebKit antaa natiiville päiväkentälle min-widthin (levein päiväys) ja pakottaa content-boxin, jolloin `width: 100%`
  + padding ylitti sarakkeen: lomasuunnittelijan Lähtö ja Paluu menivät päällekkäin (16 px) ja Paluu, Hankittu ja merkinnän Päivä
  ulottuivat kortin tai näytön yli. Natiivi valitsin säilyy. Älä poista tätä sääntöä, ja anna uusille päiväkentille sama tyyli.
  `.numrow` tasaa kentät alareunaan (otsikko "Joka (päivää)" rivittyy 320 px:llä) ja alle 360 px:llä kuukausivalikoissa on pienempi
  padding, jotta "maaliskuu" mahtuu.
- Kuvakkeet: oma pieni `ICONS` (kasvi, pisara, taimi, kostea, ruukku, muistio, varoitus, neuvo, kuva, ok, aurinko, lumi, laukku, kalenteri, kello) samalla
  `ico()`-mallilla ja tyylillä B kuin keittokirjassa. Värit samat CSS-muuttujat; lisäksi `--leaf`, `--water`, `--warn`.

## Testaus

- `node --check` sivun skriptille. Playwright 390×844 (myös 820×1180 ja tumma tila) tilallisella Supabase-korvikkeella:
  `window.__DB` (plants, plant_events), `rpc("plant_status")` laskee samoilla säännöillä kuin tietokanta, `rpc("my_hidden_sections")`
  ja `can_i_edit` asetuksista (rooli editor/reader, piilotettu osio), `storage` upload → blob-URL. Kiinteä päivä
  `page.clock.set_fixed_time("2026-12-13T10:00:00")` (talvi) ja kesäkuu (lannoitus). Testattavat: Tänään-järjestys, kastelu + Kumoa,
  kostea siirtää muistutusta, tehty tänään + Kumoa, kasvin sivu (väli, talvitauko, neuvo), muu päivä, merkintä + poisto + Kumoa, uusi
  kasvi kuvineen (960×1200), muokkauksen peruutus kysyy, arkistointi + Kumoa, poisto, lukija (kastelu kyllä, muokkaus ei), piilotettu
  osio (ei hakuja), kirjautumaton, keittokirjasta tultaessa `#kkLink`. Keittokirjan kortti: korvike, jonka tuntemattomat ketjumetodit
  ohitetaan (Proxy), `#plantCard` ja Hallinnan chippi.
- **Tuplamerkinnät** (13.12.2026): kasvi, joka on kasteltu tänään → `.wdone` himmeänä eikä `.primary[data-water]`ia; `mark()` suoraan
  `page.evaluate` → ei uutta riviä ja ilmoitus; kastelu → nappi vaihtuu, Kumoa palauttaa; Muu päivä aiemman kastelun päivälle estyy; toisen
  laitteen merkintä (`__DB.plant_events.push(…)` sivun ollessa auki) → etusivun Kastelin ei tuplaa ja lista päivittyy; kaudella vain vettä →
  Lannoitevedellä tallentaa pelkän lannoituksen (fixtuurissa `fert_from` 11, `fert_to` 2, jotta joulukuu on kautta). Stubin select tarvitsee
  `eq().eq().in()`.
- **Mahtuminen näytölle** (13.12.2026): jokainen näkymä (etusivu, kasvit, poistunut, lomake, uusi, Muu päivä ja uusi merkintä auki,
  lukija, kirjautuminen, ei pääsyä) leveyksillä 320, 375, 390, 430 (myös tumma) ja iPad 820/1180 fixtuurilla, jossa on oikea
  pitkä paikka ja ääripitkät tekstit (60 merkin yhdyssananimi, pitkä huone, pitkä osoite hoito-ohjeessa ja merkinnässä). Tarkistus:
  `document.documentElement.scrollWidth <= clientWidth` ja ettei mikään näkyvä elementti (paitsi `#toast`) ulotu reunan yli
  (`getBoundingClientRect`), sekä Kumoa-ilmoitus näytön sisällä.
- **Päällekkäisyys ja iPhonen päiväkentät** (13.12.2026): edellisen lisäksi jokaisesta näkymästä (myös lomasuunnittelija uusi ja
  tallennettu, uusi kasvi lannoitus päällä) tarkistetaan, ettei kaksi näkyvää kenttää, nappia tai chippiä mene päällekkäin
  (pareittain `getBoundingClientRect`, ei sisäkkäisiä eikä tarttuvaa `.savebar`ia; näkyvyys `checkVisibility`, koska suljetun
  `<details>`in sisältö on muuten mukana) eikä kenttä ylitä vanhempaansa. Chromium ei näytä iPhonen päiväkenttävirhettä, joten
  testi mallintaa iOS-teeman: päiväkentille, joiden `appearance` ei ole `none`, min-width = levein `dateStyle: medium` -päiväys
  (fi-FI ja en-US) kentän fontilla, `box-sizing: content-box` ja min-height 20/11 × fonttikoko. Ennen korjausta mallinnus löysi
  Lähtö/Paluu-päällekkäisyyden 320–1180 px:llä; korjauksen jälkeen 0 löydöstä (leveydet 320, 375, 390, 430, 820, 1180, vaalea ja tumma).
  Mallinnus ei korvaa oikeaa iPhonea (valitsin, arvon pystytasaus).
- **Muistutukset** (14.12.2026): Node 22 ajaa `.ts`-tiedostot suoraan (type stripping): `logic.ts` ja `server.ts` testataan Nodessa
  (`handle` saa korvikkeen `fetch`ille: REST-kutsut muistissa olevaan dataan, push-palvelin palauttaa 201/410/500). Testattavat: salaus
  (purku node:cryptolla ja RFC 8291:n liitteen A testivektori), VAPID-allekirjoitus ja väitteet, Tänään-lista ja ennuste = sivun (sivun
  funktiot ajetaan Playwrightilla samalla datalla ja verrataan: talvi, lähtöpäivä, loma, kesä), viestit, kalenteri (rivien katkaisu ≤ 75 tavua,
  pilkun escape), reitit (403, VAPID-avainten luonti, 7.55 ei mitään, 8.05 lähettää, numero pois, otsakkeet, 410 poistaa, ei kahdesti, ilta vain
  illan tilaajille, ei myöhästynyttä, testi + 429 + 404, kalenteri 200/404, CORS; `today`: 401 ilman tunnusta ja vanhentuneella,
  sama lista kuin logiikalla, kaikki haut käyttäjän tunnuksella ja julkisella avaimella, piilotettu osio tyhjä, loman tauko). `sw.js` Nodessa korvikkeella (`self`, `registration`,
  `clients`). Sivu Playwrightilla: init-skripti antaa `PushManager`, `Notification`, `navigator.serviceWorker`, `setAppBadge` ja
  `navigator.standalone` (iPhonen Koti-valikko) korvikkeina; korvikkeeseen RPC:t `kasvit_vapid` (kelvollinen 65 tavun avain base64url),
  `kasvit_cal_token`, `am_i_admin`, `push_*`, `kasvit_cal_reset`. Testattavat: tilat (Safari-välilehti, ei tukea, estetty, ei tilattu, tilattu),
  tilaus, asetukset, testi, lopetus, ilmoituksen napautus (service workerin viesti → `go`), kalenterin osoitteet ja kopiointi, admin/lukija,
  uudelleentallennus, numero 2 → 1 → 0 kastellessa, Safari-välilehti ei koske numeroon, mahtuminen 320/390 vaalea ja tumma. Oikeaa
  iPhonen push-toimitusta ei voi testata työtilassa.
- **Kalenteri ja loma** (`t_cal.py`, 13.12.2026): fixtuurina perheen 7 kasvin asetukset, kaikki kasteltu 13.12. `intervalOf` = korvikkeen
  `plant_status` kaikilla kasveilla ja kuukausilla. Kalenterin merkit (`.cday .bd` luokka + teksti), päivän lista, kuukauden vaihto,
  Kastelin kalenterista. Loma la 19.–su 27.12.: ryhmät (5 ennen lähtöä, apua 3: pilkkulehdet 2 pv → siirto patterin läheltä 6 → 7 pv,
  kuivana vielä 1 pv; amaryllis 1 pv; pärjäävät palmuvehkat; paluupäivänä 4), ei kastelijaa, pitkä loma 19.12.–2.1. (siirto ei riitä →
  muovipussi / vesilanka), tallennus (`__DB.plant_trips`, visits tyhjä), kalenterin lomapäivät ja merkit (25.12. "!2", 26.12. "!1", 27.12.
  4), etusivun kortti, poisto + Kumoa, lähtöpäivän Tänään-lista (5), lomapäivän palkki, lukija, mahtuminen 320/390 pitkällä nimellä. Korvikkeen tietokanta on sivun muistissa: siirry sovelluksen sisällä `page.evaluate("go('#/kalenteri')")`,
  älä lataa sivua uudelleen. Keittokirjan kortti loman aikana: `t_kk_trip.py`.
