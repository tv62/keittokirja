# Koti – ohjeet Claudelle

Kodin hallintapaneeli: yksi Tänään-näkymä koko kodille. Oma sivu samassa repossa ja samassa Supabase-projektissa kuin keittokirja
ja Kasvit (ks. `CLAUDE.md`: julkinen repo, ei perheen dataa tänne; perheen tiedot projektin dokumenttiin `claude/tyon-tila.md`).
Vastaa käyttäjälle suomeksi. **Päivitä tämä tiedosto samassa commitissa, kun muutat Koti-sivua, sen tauluja tai sääntöjä.**

## Yleiskuva

- **Sivu:** https://tv62.github.io/keittokirja/koti.html (yksi tiedosto `koti.html`, HTML + CSS + vanilla JS, ei build-vaihetta).
- **Päätös 14.12.2026** (käyttäjä: "Haluan tämän erilliseksi sovelluksekseen. Tehdään tämä heti."): oma sovellus ja oma kuvake
  kotinäytölle, sama kirjautuminen ja jäsenet kuin keittokirjassa. Clauden ehdotuksesta käyttäjä valitsi säätiedot ja aamukatsauksen
  ("kuulostaa mainiolta idealta"); **sulatukset jätettiin pois** (käyttäjä: "jos sulatus on hankala, sitä ei tarvitse tuoda": sulatuslaskenta
  on keittokirja.html:ssä, eikä sitä kopioitu).
- **Ei omaa osiota:** jokainen kortti näkyy vain, jos sen osio on käyttäjälle avattu (viikko, kasvit, pakastin, viinit; RLS estää datan).
  Sää ja katsaus näkyvät kaikille perheen jäsenille. Ei-jäsen näkee "Tunnuksellasi ei ole vielä pääsyä" (tunnistus: `home_settings`-rivi
  näkyy vain perheelle).
- **Kuvake** (oma piirros samalla tyylillä kuin keittokirjan pata ja Kasvien tulppaani): talo, punainen katto, lämpimästi valaistut ikkunat,
  savupiippu. Lähde `koti-kuvake.svg` (valkoinen tausta) → `koti-touch-icon.png` (180), `koti-192.png`, `koti-32.png`; otsikon logo `koti.svg`
  (ilman taustaa ja varjoa, viewBox rajattu). Uudelleen: `rsvg-convert -w 1024 -h 1024 koti-kuvake.svg -o k.png` ja pienennys PIL:llä (LANCZOS).
  **Talo suurennettu 14.12.2026** (käyttäjän toive: kuvake suuremmaksi kotinäytöllä): koko piirros 1,3-kertaiseksi (`scale(1.3)` ulommassa
  ryhmässä), täyttää noin 83 % kuvakkeesta kuten pata ja tulppaani (aiemmin 63 %). Kuvakelinkeissä ja manifestissa `?v=2`, jottei Safari käytä
  välimuistin vanhaa kuvaa; seuraavassa muutoksessa `?v=3`. Jo tallennettu kotivalikon pikakuvake ei päivity: poista ja lisää uudelleen.
  `koti.webmanifest` (id `koti`, start_url `koti.html`, standalone).
- **Linkit muihin sovelluksiin:** reseptit, viikko, ostoslista, pakastin ja viinit avautuvat keittokirjaan (`keittokirja.html#/…`), kastelut ja
  loma Kasveihin. Kodista tultaessa (`document.referrer` sisältää koti.html → `sessionStorage kv_koti`) keittokirjan yläpalkissa on talokuvake
  `#kotiLink` (ennen ⚙️:tä) ja Kasvien yläpalkissa "Koti"-linkki (`#kotiLink`, Kasveissa viimeisin lähde voittaa: `kv_kk` / `kv_koti`).

## Sisältö (etusivu)

Ylhäältä alas (iPadilla ≥ 760 px kahdessa sarakkeessa: vasemmalla katsaus ja sää, oikealla ateriat, kastelut, huomiot ja linkit):

- **Päivä:** "Maanantai 14. joulukuuta · viikko 51".
- **Katsaus** (`briefLines()`): tervehdys kellonajan mukaan (huomenta < 10, päivää < 17, iltaa < 22, yötä) ja rivi kuvakkeineen kustakin
  aiheesta: sää ("Tänään lumisadetta, −8…−2 °C, sadetta noin 3 mm." + kova tuuli ≥ 10 m/s), ruoka ("Lounas: …. Päivällinen: …." tai "ei ole vielä
  suunniteltu päivällistä"), kasvit ("Kasteltavana 3 kasvia: A · B · C", lähtöpäivänä "kastele ennen lähtöä", lomalla "muistutukset tauolla"),
  loma 1–7 pv päässä ("Loma alkaa keskiviikkona (2 pv)"), pakastin (ohittanut käyttöpäivän / käytä pian) ja kellari (juo pian).
  **Klo 18 jälkeen katsaus kertoo huomisesta** (sää ja päivällinen; arkilounas ei, viikonloppulounas kyllä), kuten keittokirjan viikkokortti.
  Kasvien nimien erotin " · " (nimessä voi olla pilkku), yksiköiden edessä sitova väli.
- **Sää** (Open-Meteo, ks. alla): nyt (kuvake, lämpötila, kuvaus, tuntuu kuin, tuuli m/s), 12 seuraavaa tuntia vieritettävänä rivinä (sade mm),
  6 päivää (kuvake, nimi + kuvaus + kova tuuli, alin / ylin, sade ≥ 0,5 mm), aurinko nousee / laskee ja päivän pituus, lähdemaininta
  "Säätiedot: Open-Meteo" (CC BY 4.0 vaatii). Ilman paikkakuntaa: "Aseta paikkakunta ›" (muokkaajalle).
- **Tänään syödään** (`meal_plan` tänään ja huominen): lounas ja päivällinen, merkinnät tähteet / pakastimesta / valmisruoka / valmistusaika
  (`fmtTime` kuten keittokirjassa). Reseptin nimi avaa reseptin keittokirjassa; valmisruoka ja oma merkintä eivät ole linkkejä. Klo 18 jälkeen
  myös huominen. Linkki Viikkosuunnitelmaan.
- **Kastele tänään** (palvelinfunktion `today`-reitti, ks. alla): kasvit tiloineen (myöhässä, ei merkintää, lähtöpäivä, lannoitevedellä) ja
  **✓ Kastelin** (lannoitevedellä, jos lannoitus on vuorossa; silloin myös "vain vettä"). Kastelu `markWater`: sama tarkistus kuin Kasveissa
  (sama merkintä samalle kasville ja päivälle vain kerran, myös toiselta laitteelta), insert `plant_events`, rivi pois heti, ilmoitus + Kumoa
  (poistaa rivit), sitten lista palvelimelta uudelleen. Koko perhe saa kastella (RLS kuten Kasveissa). "Kasteltu tänään: …", lomalla
  "Lomalla, paluu … Kastelumuistutukset ovat tauolla."
- **Huomiot:** loma 30 pv sisällä (→ Kasvien lomasuunnitelma), pakastin käytä pian (`use_by` ≤ tänään + 30, saman lajin ja nimen paketit
  yhtenä, aikaisin päivä; punainen piste = ohi, keltainen = pian; enintään 4 + "ja N muuta"), kellari juo pian (kellarin pullot, joiden
  `drink_to` ≤ tämä vuosi; punainen = ohittanut parhaan; pullomäärä).
- **Pikalinkit** (osioiden mukaan): Keittokirja, Viikko, Ostoslista, Kasvit, Pakastin, Viinikellari.
- Alalaidassa "Päivitetty klo …".

## Asetukset (`#/asetukset`, ⚙️)

- **Sään paikkakunta** (muokkaajalle): haku Open-Meteon paikkahausta (`geocoding-api.open-meteo.com/v1/search`, `language=fi`, 6 tulosta),
  valinta tallentaa `home_settings`: place (Suomessa pelkkä nimi, ulkomailla "Nimi, Maa"), lat ja lon **kahden desimaalin tarkkuudella (noin 1 km)**.
  Kodin sijainti on perheen tietoa: se on vain tietokannassa (RLS), **ei koskaan repossa**. Lukijalle teksti "Paikkakunnan voi vaihtaa jäsen,
  jolla on muokkausoikeus."
- **Pidä näyttö päällä, kun Koti on auki** (laitekohtainen, `localStorage koti_valvo`, esim. keittiön iPad): Wake Lock, haetaan uudelleen,
  kun sivu palaa näkyviin.
- Kirjaudu ulos.

## Päivitys

- Lataus `loadAll()`: `my_hidden_sections`, `can_i_edit`, `home_settings` → `loadData()` (ateriat + reseptien nimet, pakastin, kellari, vain
  näkyvät osiot) → `route()`, sitten taustalla `loadPlants()` ja `loadWeather()` (kortit piirtyvät, kun tiedot tulevat).
- Sivu palaa näkyviin → data uudelleen, jos yli 60 s vanha. Auki jätetty sivu: minuutin välein tarkistus, data 10 min välein ja aina päivän
  vaihtuessa, sää 15 min välein (`WX_TTL`). Tervehdys ja klo 18 vaihto päivittyvät minuutin välein.
- Sää välimuistissa laitteella (`localStorage koti_saa`, avain = koordinaatit), joten avaus näyttää heti edellisen sään.

## Sää: Open-Meteo

- `https://api.open-meteo.com/v1/forecast?latitude=…&longitude=…&current=…&hourly=…&daily=…&timezone=Europe/Helsinki&wind_speed_unit=ms&forecast_days=6`
  suoraan selaimesta (CORS sallittu, ei avainta). Maksuton ei-kaupalliseen käyttöön (alle 10 000 kutsua päivässä), lisenssi CC BY 4.0 → maininta
  kortissa pakollinen. Koordinaatit lähtevät palveluun pyöristettyinä.
- Säätila WMO-koodista `wxInfo(koodi, päivä)` → [kuvake, teksti]: 0 selkeää (yöllä kuu), 1–2 puolipilvistä, 3 pilvistä, 45/48 sumua, 51–55 tihku,
  56/57 ja 66/67 jäätävä, 61–65 sade, 71–77 lumi, 80–82 sadekuurot, 85/86 lumikuurot, 95–99 ukkonen.
- Sääkuvakkeet `w_sun`, `w_moon`, `w_sunc`, `w_moonc`, `w_cloud`, `w_fog`, `w_drizzle`, `w_rain`, `w_sleet`, `w_snow`, `w_thunder` samaan
  24 px ruudukkoon ja viivaan kuin muut kuvakkeet; Kodin `ico()`-sävyt: aurinko/kuu `--sun` 35 %, pilvi `--muted` 12 %, sade ja tihku
  `--water` (viivat ja pisteet roolilla "rain"), pata/viikko/viini punaisina kuten keittokirjassa.

## Tietokanta

| Taulu | Sarakkeet |
|---|---|
| `home_settings` | id (aina 1, yksi rivi), place (1–80), lat, lon (numeric(5,2), molemmat tai ei kumpaakaan, place samoin), updated_at (trigger `touch_updated_at`). 14.12.2026, migraatio `koti_asetukset`. |

- **RLS:** lukeminen `is_family()` (myös "onko perheen jäsen" -tunnistus sivulla), päivitys `can_edit()`; ei insert- eikä delete-sääntöjä
  (rivi luotiin migraatiossa). `revoke all … from anon`. Testattu SQL-lohkolla: lukija näkee mutta ei päivitä, muokkaaja päivittää,
  lisäys estetty, ulkopuolinen ei näe.
- Muut tiedot luetaan suoraan keittokirjan ja Kasvien tauluista käyttäjän oikeuksilla: `meal_plan` + `recipes` (nimet), `freezer_items`,
  `wine_bottles` + upotettu `wines(...)`, kastelut `plant_events` (insert/delete).
- **Kasvit palvelimelta:** `POST …/functions/v1/kasvit` `{ today: true }` otsakkeilla `Authorization: Bearer <käyttäjän access_token>` ja
  `apikey` (julkinen avain). Funktio hakee kasvit, `plant_status`, lomat ja tämän päivän kastelut **käyttäjän tunnuksella** (RLS rajaa: piilotettu
  osio → tyhjä) ja palauttaa `todayView` (`logic.ts`): { today, plants, paused, departToday, returnToday, trip, due: [{ id, name, room, late,
  nohist, fert, pre, tip }], done: [{ id, name, kinds }] }. Sama Tänään-lista kuin Kasveissa ja ilmoituksissa. Ilman tunnusta tai vanhentuneella
  → 401. Ks. KASVIT.md → Muistutukset.
- `home_settings` ei ole varmuuskopiossa (paikkakunnan voi asettaa uudelleen).

## Myöhemmin (backlog)

Kodin muistutukset ilmoituksina (aamulla päivän ruoka ja sää, illalla sulatus), Kotityöt (toistuvat työt kastelun mallilla), Clauden kirjoittama
päivän tai viikon katsaus (ajastettu tehtävä kirjoittaa tietokantaan), pörssikooste omana osionaan (`porssi`), pörssisähkön halvat tunnit.
Ks. projektin `claude/backlog.md`.

## Testaus

- `node --check` sivun skriptille. Playwright (`t_koti.py`): supabase-js-korvike (Kasvien korvike + `not()`, `wine_bottles`-rivin upotettu
  `wines`, istunnon `access_token`, `window.__SEL` = haetut taulut) ja palvelinfunktion korvike `window.fetch`-käärellä (palauttaa testin
  `window.__TODAY`n, josta tänään kastellut poistetaan `__DB.plant_events`in mukaan; `__FN` kirjaa otsakkeet). Open-Meteo ja paikkahaku
  `ctx.route`lla (sääfixtuuri: current, 6 × 24 h, 6 päivää). Kello `pg.clock.install(time="2026-12-14T07:30:00Z")` (**UTC**: 9.30 Suomessa)
  ja `run_for`; sääfixtuurin `current.time` paikallisena.
- Testattavat: päivä ja viikko, katsaus (kaikki aiherivit, illalla huominen, lomalla, lähtöpäivänä, pelkkä sää kun osiot piilossa), sää (nyt,
  12 tuntia, 6 päivää, aurinko, maininta, kyselyn parametrit), ateriat ja linkit, kasvit ja otsakkeet, kastelu + Kumoa, lannoitevedellä, vain
  vettä, tuplamerkinnän esto, huomiot (järjestys, ohitetut punaisella, loppuneet ja kaukaiset pois), linkit osioiden mukaan, ei hakuja
  piilotetuista osioista, ei pääsyä, paikkakunnan haku ja tallennus (pyöristys, ulkomainen), lukijan asetukset, näyttö päällä, virhetilat,
  välimuisti ja 15 min päivitys, paluulinkit keittokirjaan ja Kasveihin, asettelu 320/390/430/820/1180 vaalea ja tumma (ei ylityksiä eikä
  päällekkäisyyksiä; tuntirivi `.hours` vierii tarkoituksella), ei emojeja.
- Palvelimen `today`-reitti Node-testeissä (KASVIT.md).
