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
  **Koko: talo täyttää noin 63 % kuvakkeesta** (käyttäjän valinta 14.12.2026: kokeiltu 1,3-kertaista, noin 83 % kuten pata ja tulppaani,
  mutta se oli liian suuri; alkuperäinen palautettiin). Kuvakelinkeissä ja manifestissa versio `?v=3`, jottei Safari käytä välimuistin
  vanhaa kuvaa; nosta numeroa, kun kuvake muuttuu. Jo tallennettu kotivalikon pikakuvake ei päivity: poista ja lisää uudelleen.
  `koti.webmanifest` (id `koti`, start_url `koti.html`, standalone).
- **Linkit muihin sovelluksiin:** reseptit, viikko, ostoslista, pakastin ja viinit avautuvat keittokirjaan (`keittokirja.html#/…`), kastelut ja
  loma Kasveihin. Kodista tultaessa (`document.referrer` sisältää koti.html → `sessionStorage kv_koti`) keittokirjan yläpalkissa on talokuvake
  `#kotiLink` (ennen ⚙️:tä) ja Kasvien yläpalkissa "Koti"-linkki (`#kotiLink`, Kasveissa viimeisin lähde voittaa: `kv_kk` / `kv_koti`).

## Sisältö (etusivu)

Ylhäältä alas (iPadilla ≥ 760 px kahdessa sarakkeessa: vasemmalla katsaus ja sää, oikealla ateriat, kastelut, sähkö, huomiot ja linkit):

- **Päivä:** "Maanantai 14. joulukuuta · viikko 51".
- **Koonti** (ks. Tekoälykoonti alla): Päivän koonti (tälle päivälle) ja Viikon koonti (uusin enintään 6 pv vanha) ylimpänä.
- **Katsaus** (`briefLines()`): tervehdys kellonajan mukaan (huomenta < 10, päivää < 17, iltaa < 22, yötä) ja rivi kuvakkeineen kustakin
  aiheesta: sää ("Tänään lumisadetta, −8…−2 °C, sadetta noin 3 mm." + kova tuuli ≥ 10 m/s), ruoka ("Lounas: …. Päivällinen: …." tai "ei ole vielä
  suunniteltu päivällistä"), kasvit ("Kasteltavana 3 kasvia: A · B · C", lähtöpäivänä "kastele ennen lähtöä", lomalla "muistutukset tauolla"),
  loma 1–7 pv päässä ("Loma alkaa keskiviikkona (2 pv)"), pakastin (ohittanut käyttöpäivän / käytä pian) ja kellari (juo pian).
  Sähkö sään jälkeen, vain kun on huomattavaa (ks. Sähkö).
  **Klo 18 jälkeen katsaus kertoo huomisesta** (sää ja päivällinen; arkilounas ei, viikonloppulounas kyllä), kuten keittokirjan viikkokortti.
  Kasvien nimien erotin " · " (nimessä voi olla pilkku), yksiköiden edessä sitova väli.
- **Sää** (Open-Meteo, ks. alla): nyt (kuvake, lämpötila, kuvaus, tuntuu kuin, tuuli m/s), 12 seuraavaa tuntia vieritettävänä rivinä (sade mm),
  6 päivää (kuvake, nimi + kuvaus + kova tuuli, alin / ylin, sade ≥ 0,5 mm), aurinko nousee / laskee ja päivän pituus, lähdemaininta
  "Säätiedot: Open-Meteo" (CC BY 4.0 vaatii). Ilman paikkakuntaa: "Aseta paikkakunta ›" (muokkaajalle).
  **Useampi paikkakunta** (käyttäjän toive 15.12.2026, "alkuun vaikka kahdelle"; enintään `WX_MAX` = 3): kortin otsikkorivillä "Sää" ja
  valintanapit `.wxps` (`data-wxp` = "lat,lon", valittu korostettuna; nimestä pilkkua edeltävä osa `shortPlace`, sama nimi kahdesti → koko
  nimi). Jos napit eivät mahdu otsikon viereen, `wxFit()` siirtää ne omalle rivilleen vasempaan reunaan (`.wxh.stack`, myös `resize`).
  **Valinta on laitekohtainen** ja muistetaan (`localStorage koti_saa_valinta`); poistettu tai tuntematon valinta → koti. Yksi paikkakunta:
  otsikko "Sää · Tampere" kuten ennen. Vaihto `pickPlace(key)`: välimuistin sää heti, haku vain jos yli 15 min vanha; haun aikana
  vaihdettu paikka ei ylikirjoitu (`posKey()` tarkistetaan haun jälkeen). Katsauksen säärivi seuraa valintaa: muu kuin koti alkaa nimellä
  ("Kuopio: tänään lumisadetta, …"). Viikkokoonti käyttää aina kotia.
- **Tänään syödään** (`meal_plan` tänään ja huominen): lounas ja päivällinen, merkinnät tähteet / pakastimesta / valmisruoka / valmistusaika
  (`fmtTime` kuten keittokirjassa). Reseptin nimi avaa reseptin keittokirjassa; valmisruoka ja oma merkintä eivät ole linkkejä.
  Lisukkeet (`meal_plan.sides`, 1.1.2027) omina pieninä riveinä "+ Nimi · 1,5 h" (ei tähteillä); katsauksen tekstissä vain pääruoka. Klo 18 jälkeen
  myös huominen. Linkki Viikkosuunnitelmaan.
- **Kastele tänään** (palvelinfunktion `today`-reitti, ks. alla): kasvit tiloineen (myöhässä, ei merkintää, lähtöpäivä, lannoitevedellä) ja
  **✓ Kastelin** (lannoitevedellä, jos lannoitus on vuorossa; silloin myös "vain vettä"). Kastelu `markWater`: sama tarkistus kuin Kasveissa
  (sama merkintä samalle kasville ja päivälle vain kerran, myös toiselta laitteelta), insert `plant_events`, rivi pois heti, ilmoitus + Kumoa
  (poistaa rivit), sitten lista palvelimelta uudelleen. Koko perhe saa kastella (RLS kuten Kasveissa). "Kasteltu tänään: …", lomalla
  "Lomalla, paluu … Kastelumuistutukset ovat tauolla."
- **Sähkö** (ks. Sähkö alla): hinta nyt ja luokka, tänään ja huomenna keskimäärin + kallein ja halvin tunti, kaavio, pyykkien halvin aika.
- **Huomiot:** loma 30 pv sisällä (→ Kasvien lomasuunnitelma), pakastin käytä pian (`use_by` ≤ tänään + 30, saman lajin ja nimen paketit
  yhtenä, aikaisin päivä; punainen piste = ohi, keltainen = pian; enintään 4 + "ja N muuta"), kellari juo pian (kellarin pullot, joiden
  `drink_to` ≤ tämä vuosi; punainen = ohittanut parhaan; pullomäärä).
- **Pikalinkit** (osioiden mukaan): Keittokirja, Viikko, Ostoslista, Kasvit, Pakastin, Viinikellari.
- Alalaidassa "Päivitetty klo …".

## Asetukset (`#/asetukset`, ⚙️)

- **Sään paikkakunnat** (muokkaajalle): lista `#locList` = koti ("Koti (myös viikkokoonnin sää)", **Vaihda**) ja muut (**Poista**, ilman
  vahvistusta, ilmoituksessa Kumoa). Alla haku Open-Meteon paikkahausta (`geocoding-api.open-meteo.com/v1/search`, `language=fi`, 6 tulosta):
  tila `locModeNow()` = "home" (ei kotia tai Vaihda painettu; otsikko `#locSub` "Vaihda kotipaikkakunta" + Peruuta) tai "add" ("Lisää
  paikkakunta"; piilossa, kun paikkakuntia on `WX_MAX`). Valinta tallentaa `home_settings`: koti = place, lat, lon (sama paikka poistuu
  muista), lisäys = `extra_places`-listan loppuun (sama paikka kahdesti → "on jo listalla"); paikan nimi Suomessa pelkkä nimi, ulkomailla
  "Nimi, Maa", lat ja lon **kahden desimaalin tarkkuudella (noin 1 km)**. Tallennuksen jälkeen etusivulle. Sijainnit ovat perheen tietoa:
  vain tietokannassa (RLS), **ei koskaan repossa**. Lukija näkee listan ilman nappeja: "Paikkakuntia voi lisätä jäsen, jolla on muokkausoikeus."
- **Pidä näyttö päällä, kun Koti on auki** (laitekohtainen, `localStorage koti_valvo`, esim. keittiön iPad): Wake Lock, haetaan uudelleen,
  kun sivu palaa näkyviin.
- Kirjaudu ulos.

## Päivitys

- Lataus `loadAll()`: `my_hidden_sections`, `can_i_edit`, `home_settings` → `loadData()` (ateriat + reseptien nimet, pakastin, kellari, vain
  näkyvät osiot) → `route()`, sitten taustalla `loadPlants()` ja `loadWeather()` (kortit piirtyvät, kun tiedot tulevat).
- Sivu palaa näkyviin → data uudelleen, jos yli 60 s vanha. Auki jätetty sivu: minuutin välein tarkistus, data 10 min välein ja aina päivän
  vaihtuessa, sää 15 min välein (`WX_TTL`). Tervehdys ja klo 18 vaihto päivittyvät minuutin välein.
- Sää välimuistissa laitteella paikkakunnittain (`localStorage koti_saa` = { "lat,lon": { key, at, data } }, vain nykyiset paikkakunnat;
  vanha muoto { key, at, data } kelpaa), joten avaus ja paikkakunnan vaihto näyttävät heti edellisen sään.

## Sää: Open-Meteo

- `https://api.open-meteo.com/v1/forecast?latitude=…&longitude=…&current=…&hourly=…&daily=…&timezone=Europe/Helsinki&wind_speed_unit=ms&forecast_days=6`
  suoraan selaimesta (CORS sallittu, ei avainta). Maksuton ei-kaupalliseen käyttöön (alle 10 000 kutsua päivässä), lisenssi CC BY 4.0 → maininta
  kortissa pakollinen. Koordinaatit lähtevät palveluun pyöristettyinä.
- Säätila WMO-koodista `wxInfo(koodi, päivä)` → [kuvake, teksti]: 0 selkeää (yöllä kuu), 1–2 puolipilvistä, 3 pilvistä, 45/48 sumua, 51–55 tihku,
  56/57 ja 66/67 jäätävä, 61–65 sade, 71–77 lumi, 80–82 sadekuurot, 85/86 lumikuurot, 95–99 ukkonen.
- Sääkuvakkeet `w_sun`, `w_moon`, `w_sunc`, `w_moonc`, `w_cloud`, `w_fog`, `w_drizzle`, `w_rain`, `w_sleet`, `w_snow`, `w_thunder` samaan
  24 px ruudukkoon ja viivaan kuin muut kuvakkeet; Kodin `ico()`-sävyt: aurinko/kuu `--sun` 35 %, pilvi `--muted` 12 %, sade ja tihku
  `--water` (viivat ja pisteet roolilla "rain"), pata/viikko/viini punaisina kuten keittokirjassa.

## Sähkö (pörssihinta, 15.12.2026)

- **Päätös** (käyttäjä: "meillä on pörssisähkö ja jos on selvästi hyvin kallista sähköä, voisi optimoida pyykinpesua/kuivausta"; toteutus ja
  ulkoasu Clauden valinnat, käyttäjä voi pyytää muutoksia). Näkyy kaikille perheen jäsenille (ei omaa osiota; hinnat eivät ole perheen dataa).
- **Lähde:** `https://api.xn--shknhintanyt-gcb8w.org/v1/prices?zone=FI&day=<YYYY-MM-DD>` (sähkönhintanyt.org, EBZPRO Media Ltd): c/kWh
  **sis. alv 25,5 %**, 15 min vartit (`points: [{ start, end, price }]`, Helsingin vuorokausi = edellisen päivän 22.00Z alkaen talvella),
  `complete`, ennen julkaisua `available: false, reason: not_published_yet`. CORS `*`, ei avainta. Käyttöehdot: maksuton myös kaupallisesti,
  julkisesti näytettäessä lähde ja linkki, ei turhaa kuormaa → maininta kortin alalaidassa ja välimuisti. **Hylätyt:** api.porssisahko.net ja
  api.spot-hinta.fi (ei CORS-otsaketta, selain ei saa lukea), ENTSO-E (vaatii avaimen). Jos lähde lakkaa, vaihtoehto on hakea porssisahko.net
  palvelinfunktiossa (kuten Kasvien `kasvit`).
- **Haku** `loadElec()`: tänään aina, huominen vasta klo 14 jälkeen (julkaisu noin 14.15), puuttuva tai keskeneräinen päivä uudelleen 15 min välein
  (tämä päivä ilman dataa 60 s välein). Valmis päivä tallennetaan laitteelle (`localStorage koti_sahko` = { days: { iso: { pts: [[ms, c]],
  complete } } }, vanhat päivät pois) eikä sitä haeta uudelleen. Kutsutaan käynnistyksessä, näkyviin palatessa ja minuutin välein (hakee vain
  tarvittaessa); kortti piirtyy minuutin välein, joten "nyt" vaihtuu vartin välein.
- **Hintaluokat** (`EL_CLS`, Clauden valinta): alle 5 halpa, 5–15 tavallinen, 15–25 kallis, yli 25 hyvin kallis (nyt-pillerin teksti ja
  katsauksen rajat). **Kaavion värit liukuvasti hinnan mukaan** (käyttäjän palaute 15.12.2026 "graafissa ei näy värejä": neljällä luokalla
  tavallinen 6–13 c päivä oli kokonaan harmaa): `elColor(p)` = `EL_STOPS` (vaalea / tumma tila) 2 vihreä → 6 → 10 kelta-vihreä → 15 keltainen →
  21 oranssi → 28 punainen, sama asteikko joka päivä; selite = liukuväripalkki "halpa … kallis" merkein 5, 15, 25 (`elGradient`, 0–30 c).
- **Kortti** `renderElec()`: hinta nyt (vartti) + luokka, "Tänään keskimäärin … · kallein tunti klo 17 (32,0) · halvin klo 2 (3,2)", sama
  huomiselle; kaavio = tuntien keskiarvot (`elHours`) nykyisestä tunnista viimeiseen tunnettuun (enintään noin 34 palkkia), nykyinen tunti
  rengastettu, keskiyöllä katkoviiva ja päivän lyhenne, nollaviiva negatiivisille hinnoille, alla pyykkien ajat (täytetty = halvin, ääriviiva =
  toisen päivän paras), tuntimerkit 3 h välein. Ennen klo 14 "Huomisen hinnat tulevat noin klo 14.15", sen jälkeen "Huomisen hintoja ei ole vielä julkaistu".
  Alalaidassa "Pörssihinta sis. alv 25,5 %, ilman sopimuksen marginaalia ja siirtoa. Hinnat: sähkönhintanyt.org".
- **Pyykit** (`LAUNDRY` = [nimi, osat [minuutit, kWh, valmis viimeistään klo], ohjeteksti]): Pesu (2 h, 1 kWh), Kuivaus (2 h, 2 kWh),
  Pesu + kuivaus (oletus; kuivaus pesun jälkeen), valinta laitteella (`localStorage koti_pyykki`). **Aikarajat** (käyttäjän päätökset 15.12.2026):
  aloitus aikaisintaan klo 8 (`LAUNDRY_FROM`), **pesu valmis viimeistään klo 21 ja kuivaus klo 22**, myös yhdistetyssä ohjelmassa (2 h + 2 h →
  aloitus klo 8–18); ei yöaikoja. `elPlan(avain, vartit)` → { best (halvin sallittu), days (päivä → päivän halvin), now (nyt aloitettuna, vain
  jos sallittu) }: aloitus vartin välein nykyisestä vartista, koko ohjelman ajalta pitää olla hinnat, kustannus = Σ vartin hinta × vartin kWh.
  **Rivit** (käyttäjän toive 15.12.: kannattaako siirtää huomiseen): **Tänään** ja **Huomenna** erikseen ja **Nyt aloitettuna** vertailuksi (ei,
  jos päivän paras alkaa nyt: silloin "Tänään: heti" tai "Tänään: nyt on halvin hetki"); halvin rivi täytetyllä merkillä (kaaviossa täytetty
  palkki), muu ääriviivalla. Keskihinta ja "säästö 0,05 €" (vähintään sentti verrattuna nyt aloittamiseen). Jos tänään ei enää ehdi:
  "Tänään ei enää ehdi." Ohjeteksti valitun ohjelman mukaan. Säästö pelkästä pörssihinnasta (aikasidonnaista siirtoa ei huomioida). Huomisen
  hinnat tulevat korttiin, kaavioon ja riveille noin klo 14.15 (vuorokausimarkkinan julkaisu); ennen sitä "… Sen jälkeen näet tästä, kannattaako
  pyykit siirtää huomiseen."
- **Katsausrivi** `elBrief()` (aamulla loppupäivä, klo 18 jälkeen myös huominen): kalliit tunnit ≥ 15 ryhmiteltynä (enintään 2 kalleinta jaksoa)
  "Sähkö hyvin kallista klo 9–10 ja 17–21, jopa 32 c/kWh. Pyykit halvimmin klo 10.00 alkaen." (≥ 25 = hyvin kallista; pyykit = `elPick`:
  valitun ohjelman halvin päivän sisällä tänään tai huomenna, sen puuttuessa halvin sallittu); kaikki alle 5 → "Sähkö on halpaa, keskimäärin 3,0 c/kWh."; hinta ≤ 0 → "Sähkön hinta on nollassa tai alle
  klo 12–14."; muuten ei riviä.

## Tekoälykoonti (15.12.2026)

- **Päätös** (käyttäjä 15.12.2026: "Tehdään suosituksesi mukaisesti. Luulen, että haluan sen lopulta päivittäiseksi"): Clauden ajastettu tehtävä
  (sisältyy tilaukseen, ei API-avainta) kirjoittaa koonnin **kerran viikossa, sunnuntaisin klo 19.42** (Suomen aikaa); myöhemmin päivittäiseksi
  (`kind = 'paiva'`, tietokanta ja kortti tukevat jo). Kulutus: yksi lyhyt tehtävä viikossa.
- **Ajastettu tehtävä** "Kodin viikkokoonti" (käyttäjän claude.ai-tilillä, ei repossa; automaattinen hyväksyntä, Supabase-liitäntä): oma lyhyt
  ohje (ei lue CLAUDE.md:tä eikä liitä repoa) → `select private.koti_digest_prefetch();` → `sleep 15` → `select private.koti_digest_input('viikko');`
  → kirjoittaa 2–6 osaa (100–170 sanaa, vain tietopaketin tiedot) → `select private.koti_digest_save('viikko', '<today>', $j$[…]$j$::jsonb);`.
  Kirjoitusohjeet: osion järjestys yleinen (sää, sähkö jos huomenna kallista) → viikko → pakastin → kasvit → viinit, viikonpäivät lyhenteinä,
  ei keksittyä, ei neuvoja terveydestä tai rahasta. Ohjetta muutetaan ajastetun tehtävän asetuksista (`update_trigger`).
- **Näkyvyys osioittain:** koonti tallennetaan osina, ja jokaisella osalla `sections` = ne osiot, joiden tietoja se käyttää (`yleinen` = vain sää
  ja sähkö). RLS näyttää osan vain, jos käyttäjä näkee kaikki sen osiot (testattu: viinit piilossa → viiniosa pois, pakastin piilossa →
  viikko + pakastin -osa pois, ulkopuolinen ei näe mitään, kirjoitus estetty, tuntematon osio estetty).
- **Tietopaketti** `private.koti_digest_input(p_kind, p_today)` (jsonb): `past` (ateriat nimineen ja merkintöineen: tähde, pakastimesta,
  valmisruoka, uusi, Top; uudet reseptit; kastelukerrat; avatut viinit), `coming` (ateriat, suunnittelemattomat päivälliset, päivän
  muistiinpanot, kasteltavat `plant_status`ista, loma; **loman päivät jätetään pois** suunnittelemattomista päivällisistä ja kasteluista),
  `freezer_soon` (30 pv), `freezer_meals`, `wines_soon` (`drink_to` ≤ tämä vuosi, ei säästettyjä), `weather` (päivät, säätila suomeksi
  `private.koti_wmo`, min/max, sade, tuuli) ja `electricity.today/tomorrow` (`private.koti_el_day`: keskihinta, kallein ja halvin tunti,
  tunnit ≥ 15 ja ≥ 25, halvin 4 h jakso klo 8–18 alkaen). viikko = tänään −6 … tänään ja huomisesta 7 pv; paiva = eilinen ja tänään–huominen.
- **Sää ja sähkö** `private.koti_digest_prefetch()`: pg_net-haut (Open-Meteo `home_settings`-koordinaateilla 2 desimaalia, sähkönhintanyt.org tänään
  ja huominen), pyyntöjen id:t tauluun `private.koti_fetch` (key `saa` / `sahko0` / `sahko1`); `koti_digest_input` lukee vastaukset
  `net._http_response`sta (enintään 6 h vanhat).
- **Tallennus** `private.koti_digest_save(p_kind, p_day, p_parts)`: korvaa saman lajin ja päivän koonnin, 1–8 osaa, osa ≤ 600 merkkiä.
  Kaikki koontifunktiot `private`-skeemassa (eivät näy rajapinnassa; execute vain postgres, eli Supabase-liitäntä).
- **Kortti** `renderDigest()` (`#digest` katsauksen yläpuolella): `home_digest` haetaan `loadData()`ssa (6 pv), päivän koonti ensin, sitten viikon;
  osa = kuvake (`DG_ICON`: yleinen talo, viikko pata, kasvit, pakastin, viini; useasta osiosta viimeinen) + teksti; alalaidassa
  "Clauden kirjoittama · su 20.12. klo 19.45" ja **Piilota** → lyhyt rivi "Viikon koonti · su 20.12. ›", jonka napautus avaa.
  **Viikon koonti on oletuksena kiinni** (käyttäjän toive 15.12.2026; `DG_OPEN0`, päivän koonti oletuksena auki): uusi viikkokoonti näkyy lyhyenä
  rivinä, jossa pilleri **Uusi** (`.dgnew`), kunnes se avataan tällä laitteella. Tila laitteella koonneittain `localStorage koti_koonti_tila` =
  {"viikko:2026-12-20": 1 auki | 0 kiinni}, viimeiset 10 (`dgSet`; vanha `koti_koonti_piilo` poistetaan).
- **Ensimmäinen koonti** kirjoitettiin käsin 15.12.2026 (ti) tietopaketin pohjalta; ajastetun tehtävän koeajo korvasi sen samana päivänä
  (onnistui 1,5 minuutissa ilman lupakysymyksiä).
- `home_digest` ei ole varmuuskopiossa (koonnit voi kirjoittaa uudelleen).

## Tietokanta

| Taulu | Sarakkeet |
|---|---|
| `home_settings` | id (aina 1, yksi rivi), place (1–80), lat, lon (numeric(5,2), molemmat tai ei kumpaakaan, place samoin; koti, myös viikkokoonti), extra_places (jsonb, oletus `[]`: sääkortin muut paikkakunnat [{place, lat, lon}], check `private.koti_places_ok`: taulukko, enintään 4, täsmälleen nämä avaimet, place 1–80, lat/lon lukuja rajoissa ja enintään 2 desimaalia), updated_at (trigger `touch_updated_at`). 14.12.2026, migraatio `koti_asetukset`; extra_places 15.12.2026, migraatio `koti_saa_paikat` (testattu: muokkaaja päivittää, tarkka sijainti hylätään, lukija ei päivitä). |
| `home_digest` | id, kind (`viikko`/`paiva`), day (koonnin päivä), sort (0–20), sections (text[] ⊆ yleinen, viikko, kasvit, pakastin, viinit; 1–5), body (1–600), created_at. RLS: luku perheelle, jos kaikki osion osat näkyvät (`can_see`); ei kirjoitusta rajapinnasta. 15.12.2026, migraatiot `koti_koonti`, `koti_koonti_loma`. |
| `private.koti_fetch` | key (`saa`/`sahko0`/`sahko1`), req_id (pg_net), at – koonnin sää- ja sähköhakujen pyynnöt. |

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

Kodin muistutukset ilmoituksina (aamulla päivän ruoka ja sää, illalla sulatus), Kotityöt (toistuvat työt kastelun mallilla), koonti
päivittäiseksi (aamulla, `kind = 'paiva'`), pörssikooste omana osionaan (`porssi`), sähkön jatko
(ilmoitus hyvin kalliista päivästä, marginaali ja siirtohinta asetuksiin).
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
- **Sähkö** (`t_elec.py`, ajaa `t_koti.py`:n apurit portissa 8774): hintojen korvike `ctx.route("https://api.xn--shknhintanyt-gcb8w.org/**")`
  (`el_json(päivä, 96 hintaa)`, `el_prices(fn(tunti, vartti))`; `None` = ei vielä julkaistu, `el_fail` = 500; `pg.el_urls` = haetut päivät).
  `t_koti.py`:n oletus `MILD` (6–12 c, ei katsausriviä). Pyykkien ajat verrataan Pythonilla laskettuun (`plan()`, sama kustannus). Testattavat:
  kallis aamu (katsausrivi, vain tämä päivä haetaan, hinta nyt, yhteenveto, kaavion palkit, rivit ja säästö, valinta + muistaminen, välimuisti
  uudelleenlatauksessa), iltapäivä huomisineen (33 palkkia, keskiyön merkki), myöhästynyt julkaisu (uusi yritys vasta 15 min päästä, valmiita ei
  haeta uudelleen), halpa ja negatiivinen hinta (nollaviiva), virhe, ilta (huominen katsauksessa), päivän vaihtuminen ja asettelu 320–1180.
- **Koonti** (`t_digest.py`, portti 8775): korvikkeen `home_digest`-rivit (viikko, vanha viikko, päivä, eilinen päivä) → kortit järjestyksessä,
  vanhat pois, viikon koonti oletuksena kiinni + Uusi-merkki, avaus ja Piilota (`localStorage`, säilyy uudelleenlatauksessa, enintään 10),
  uusi koonti kiinni vaikka edellinen oli auki, vanhan avaimen siivous, ei koontia → ei korttia, asettelu 320–1180 kiinni ja auki. RLS ja tallennus SQL-lohkolla (`do $$ … raise exception 'TULOS …' $$`).
- **Paikkakunnat** (`t_places.py`, portti 8776; kuvat `shot_places.py`): `home_settings.extra_places`, säähaku paikkakunnan mukaan
  (`by_lat`: oma `ctx.route` sivun latauksen jälkeen, Kuopiossa eri lämpötila) → napit ja valinta, vain valitun haku, valinta muistetaan
  (myös uudelleenlatauksessa), välimuisti paikkakunnittain (paluu ilman hakua), katsauksen säärivi nimellä, virhe valitulle paikalle, yksi
  paikka, vanha välimuistimuoto ja tuntematon valinta, asetukset (lisäys loppuun, enintään 3, poisto + Kumoa, valitun poisto → koti, sama
  paikka kahdesti, Vaihda / Peruuta, lisäpaikka kodiksi), tallennusvirhe (`__CFG.failWrite`), lukija, asettelu 320–1180 kolmella pitkällä nimellä.
