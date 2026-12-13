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
- **Linkki keittokirjan etusivulle, helppo poistaa:** keittokirja.html:n lohko `KASVIT-LINKKI` (alku- ja loppumerkki kommentteina,
  `$("newHomeBtn").onclick`in jälkeen). Pois päältä `PLANT_LINK = false`; kokonaan pois poistamalla lohko. Lohko luo itse kortin,
  tyylinsä ja käärii `renderHome`n, joten muualle ei tarvitse koskea. Kasvit-osio `SECTIONS`issa ja kuvake `kasvi` jäävät.
- Vaiheistus (Clauden suunnitelma, käyttäjä hyväksyi "Aloitetaan tekeminen"): **vaihe 1 tehty 13.12.2026** (tämä). Vaihe 2 =
  kasvukuvat aikajanana, ongelmamerkinnät kuvin, kasteluvälin itsesäätö "multa kostea / rutikuiva" -palautteesta. Vaihe 3 =
  ilmoitukset puhelimeen (iOS:n verkkosivuilmoitukset Koti-valikon sovellukselle, GitHub Actions lähettäisi aamulla) ja
  vuodenaikojen läpikäynti Clauden ajastettuna tehtävänä. Ks. backlog.

## Kastelulogiikka (tietokannassa: `public.plant_status(p_today date)`)

Sama säännöstö on kahdessa paikassa: tietokannan funktiossa (laskee) ja `kasvit.html`:n `adjNotes()`issa (vain selitysteksti
kasvin sivulla) sekä `mark()`in välittömässä päivityksessä. Jos muutat sääntöjä, muuta kaikki ja tämä kuvaus.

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

## Tietokanta

| Taulu | Sarakkeet |
|---|---|
| `plants` | id, name (1–60), species (laji suomeksi), latin, room (huone), spot (paikka huoneessa), window_dir (`etelä`/`länsi`/`itä`/`pohjoinen`, null = ei tiedossa), window_dist (`ikkunalla`/`lähellä` = 1–2 m/`kaukana`), near_heat (bool), water_summer + water_winter (1–120 pv), water_adj (0,5–2), water_tip (≤ 160, näkyy Tänään-rivillä), fert_days (7–180, null = ei lannoiteta), fert_from + fert_to (kuukaudet 1–12), fert_note (lannoite ja annos ≤ 200), toxic (`ei`/`lievä`/`myrkyllinen`, null = ei tiedossa), care (hoito-ohje ≤ 4000, `- `-rivit luetteloksi), notes (omat ≤ 1000), acquired_on, image_path (`kasvit/<uuid>.jpg`), archived_on (poistui: kuoli / annettiin pois; palautettavissa), created_by, created_at, updated_at (trigger `touch_updated_at`) |
| `plant_events` | id, plant_id (FK plants, on delete cascade), kind (`kastelu`/`lannoitus`/`kostea`/`multa` = mullanvaihto/`huomio`/`ongelma`/`neuvo` = Clauden neuvo/`kuva`), day (oletus Helsingin päivä), note (≤ 4000), image_path, created_by, created_at. Indeksi (plant_id, kind, day desc). |

- **RLS:** lukeminen `can_see('kasvit')`. `plants` kirjoitus `can_edit()`. `plant_events` insert ja delete: `can_edit()` TAI
  (`can_see('kasvit')` ja kind ∈ kastelu, lannoitus, kostea) = koko perhe merkitsee ja perii; update vain `can_edit()`.
  Migraatiot `plants` ja `plants_moist_check` (13.12.2026). Testattu SQL-lohkolla (muokkaaja, lukija, piilotettu).
- **Storage:** sama yksityinen bucket `recipe-images`, kansio `kasvit/`: kuva 960×1200 (4:5 pystykuva, keskeltä rajattu) ja
  `-pk.jpg` 240×300. Metatiedot (sijainti, laite, aika) jäävät pois, koska kuva tallennetaan canvasilta uutena JPEGinä (testattu 13.12.2026). Lukusääntö "family read recipe images": `kasvit/`-polut vain `can_see('kasvit')`. Kuvat lisää muokkaaja
  sivulla (Claude ei voi ladata Storageen).
- **Varmuuskopio:** `plants` ja `plant_events` ovat `varmuuskopioi.py`:n `TABLES`issa (13.12.2026); kuvat tulevat bucketin mukana.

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
- Ilmoitukset eivät vielä tule puhelimeen: sivu näyttää Tänään-listan, ja keittokirjan etusivun kortti kertoo tänään kasteltavat.

## Sivun rakenne (kasvit.html)

- Näkymät `VIEWS`: `loadView`, `authView`, `noAccessView` (osio piilotettu), `homeView`, `plantView`, `editView`. Osoitteet:
  `#/` etusivu, `#/kasvi/<id>` kasvi, `#/kasvi/<id>/muokkaa` ja `#/uusi` lomake (vain muokkaaja; muuten etusivulle).
  `go(hash, {replace})` + `back(fallback)` + `history.state.d` kuten keittokirjassa, vierityskohta `history.state.y`.
  Yläpalkki: etusivulla logo + "Kasvit" ja keittokirjasta tultaessa (`document.referrer` → `sessionStorage kv_kk`) oikealla
  `#kkLink` "Keittokirja"; alasivuilla `#hBack` "← Kasvit" / "← Peruuta" ja pieni logo (`body.sub`).
- Data `loadData()`: `plants` (kaikki), RPC `plant_status(today)` → `stat`, tämän päivän `kastelu/lannoitus/kostea` → `doneToday`.
  `refresh(force)` enintään 15 s välein (näkyviin palatessa, päivän vaihtuessa minuutin tarkistuksella), avoimen kasvin historia
  haetaan samalla uudelleen. Hoitohistoria `hist` (Map) haetaan kasvin sivulla (300 uusinta).
- **Etusivu** `renderHome()`: vuodenaikakortti `SEASON_NOTE[kk]` (Suomen vuodenajat), **Tänään** (`stateOf(p)` → { due, now, late,
  fert }; järjestys: eniten myöhässä, ilman merkintää, nimi) rivinä `taskHtml`: nimi · huone, tila, vinkki ja napit
  `data-water` (+ `data-fert` 1 = kastelu + lannoitus), "Vain vettä", `data-moist`. **Tehty tänään** (kaikkien merkinnät, `data-undo`
  = poista kasvin tämän päivän merkinnät). **Tulossa** 7 pv päiväriveinä. **Kasvit** huoneittain (`plantRow`, huoneen nimi
  Georgia-kursiivilla, "Muut" viimeisenä). Muokkaajalle "+ Lisää kasvi" ja vihje Claudesta. **Poistuneet kasvit** `<details>`.
- `mark(pid, kinds, btn, day)`: insert → `doneToday`, välitön tilan päivitys (samat säännöt) ja `hist`, ilmoitus + Kumoa
  (`removeEvents`), sitten `refresh(true)`. Kumoa-ilmoitus `toast(teksti, virhe, ms, undo)` kuten keittokirjassa (`UNDO_MS` 8 s).
- **Kasvin sivu** `renderPlant(p)`: kuva (4:5, max 360 px; iPadilla vasemmalla), nimi, laji · *latin*, paikka `.pplace` (huone · paikka
  omalla rivillään, alla harmaana ikkuna, etäisyys ja patteri; rivittyy, ei `nowrap`ia: 13.12.2026 pitkä paikka levensi sivun iPhonessa), myrkyllisyys
  (`TOX_TXT`), kortti Kastelu (tila, viimeksi, "Väli nyt 11 pv (talviväli, patterin lähellä tiheämmin) · kesällä 7, talvella 14",
  napit Kastelin tänään / Lannoitevedellä (kaudella), alla omalla rivillään `.tlinks` Multa vielä kostea (kun kasteltava) / Muu päivä… =
  `#odDate` + `#odFert`) ja
  Lannoitus, hoito-ohje ja muistiinpanot (`richText`: kappaleet ja `- `-luettelot), **Hoitohistoria** (`EV` = kuvake ja nimi lajeittain;
  ✕ = poisto + Kumoa, perheelle vain kastelu/lannoitus/kostea), muokkaajalle "+ Merkintä" (`newEv`: huomio / mullanvaihto / ongelma,
  päivä, teksti), ohje "Voiko kasvi huonosti? Kerro Claudelle…", Muokkaa kasvia. Poistuneella kasvilla palkki + Palauta.
- **Lomake** `openEdit(p)`: kuva (`pf_file` → keskeltä 4:5 → `uploadPic` kansioon `kasvit/`; vanha poistetaan onnistuneen
  tallennuksen jälkeen), nimi, laji, latin, huone (+ olemassa olevat huoneet chippeinä), paikka, ikkunan suunta ja etäisyys (chipit),
  patteri, kasteluvälit, vinkki, lannoitus (ruutu, väli, kausi kuukausina, lannoite), myrkyllisyys, hoito-ohje, muistiinpanot, hankittu.
  Tallenna-palkki alareunassa; tallentamattomat muutokset kysytään (Peruuta, takaisin-ele: `formState`/`edSnap`). Muokkauksen
  jälkeen `back()` kasvin sivulle, uuden jälkeen kasvin sivu korvaa lomakkeen. Alaosassa "Kasvi poistui" (`archived_on`, Kumoa) ja
  "Poista kasvi ja sen historia" (toinen napautus vahvistaa 5 s sisällä).
- **Pitkät tekstit:** `body { overflow-wrap: break-word }` ja chipeissä `max-width: 100%; overflow-wrap: anywhere`, jotta pitkä nimi, huone,
  sana tai osoite ei levennä sivua. Älä käytä `white-space: nowrap` käyttäjän kirjoittamalle tekstille.
- Kuvakkeet: oma pieni `ICONS` (kasvi, pisara, taimi, kostea, ruukku, muistio, varoitus, neuvo, kuva, ok, aurinko, lumi) samalla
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
- **Mahtuminen näytölle** (13.12.2026): jokainen näkymä (etusivu, kasvit, poistunut, lomake, uusi, Muu päivä ja uusi merkintä auki,
  lukija, kirjautuminen, ei pääsyä) leveyksillä 320, 375, 390, 430 (myös tumma) ja iPad 820/1180 fixtuurilla, jossa on oikea
  pitkä paikka ja ääripitkät tekstit (60 merkin yhdyssananimi, pitkä huone, pitkä osoite hoito-ohjeessa ja merkinnässä). Tarkistus:
  `document.documentElement.scrollWidth <= clientWidth` ja ettei mikään näkyvä elementti (paitsi `#toast`) ulotu reunan yli
  (`getBoundingClientRect`), sekä Kumoa-ilmoitus näytön sisällä.
