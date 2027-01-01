# Perheen keittokirja – ohjeet Claudelle

Tämä tiedosto on keittokirjan ajantasainen kuvaus. **Päivitä se samassa commitissa aina, kun muutat
sovellusta, tietokantaa tai sääntöjä.** Vastaa käyttäjälle suomeksi.

> Repo on JULKINEN. Älä koskaan kirjoita tänne (tai mihinkään repon tiedostoon) sähköpostiosoitteita,
> salasanoja, avaimia (paitsi selaimen julkinen avain, joka on jo sivulla), reseptejä tai muuta perheen dataa.
> Perheen dataa ovat myös reseptien, viinien, menujen ja pakasteiden nimet ja määrät, kellarin sisältö ja jäsenten tiedot:
> ne kirjataan projektin dokumenttiin `claude/tyon-tila.md` (ks. Työn tila). Esimerkeissä käytä yleisiä nimiä, ei perheen omia.
> (Repon historia siivottiin perheen datasta 11.12.2026.)

## Yleiskuva

- **Sivu:** https://tv62.github.io/keittokirja/keittokirja.html (GitHub Pages, julkaisu `main`-haarasta)
- **Koodi:** yksi tiedosto `keittokirja.html` (HTML + CSS + vanilla JS). Ei build-vaihetta.
- **Data ja kirjautuminen:** Supabase-projekti `keittokirja`, ref `uzeaweqwthoofbmodutf`, alue eu-north-1, ilmaistaso.
- **Kirjasto:** `@supabase/supabase-js@2.45.4` (UMD, jsDelivr). Sivulla vain julkinen publishable-avain.
- `.nojekyll` pitää GitHub Pagesin julkaisemassa tiedostot sellaisenaan. Älä poista.
- **Kuvake** (valittu 11/2026, vaihtoehto E: punainen valurautapata sivulta valkoisella pohjalla, oma piirros, ei
  tuotemerkkiä): lähde `kuvake.svg` → `apple-touch-icon.png` (180, kotivalikko), `icon-192.png`, `favicon-32.png`.
  Uudelleen: `rsvg-convert -w 1024 -h 1024 kuvake.svg -o k.png` ja pienennys PIL:llä (LANCZOS). Läpinäkymätön, ei pyöristystä
  (iOS pyöristää). Jo tallennettu kotivalikon pikakuvake ei päivity: poista ja lisää uudelleen Safarin Jaa-valikosta.
  Otsikon logo `pata.svg` = sama pata läpinäkyvällä taustalla ilman varjoa, viewBox rajattu pataan (`h1 .logo`, 1.15em).
- **Kellarikartan kuvake** `kellarikartta.svg` (käyttäjän valinta E 13.11.2026, oma piirros samalla tyylillä kuin pata):
  pyramidiviiniteline 3-2-1, mustat pullot, punaiset korkit, ohuet puurimat, **kolmion sisällä vaalea puu** (käyttäjän toive
  13.11.2026: tausta vain telineen muotoisena, erottuu myös tummassa tilassa; vaihtoehto kerma `#f8efdc`, aiempi pyöristetty
  neliötausta hylätty). Napissa 1,6em. Hylätyt: tynnyri pystyssä / telineellä, 3×3-teline, holvikellari, pyramidi 4-3-2-1,
  pyramidi pystyrimoin.
- **Kellarissa-merkki** `pullo.svg` (käyttäjän valinta P1 13.11.2026, korvasi 🍾-emojin): viinipullo pystyssä, musta lasi, punainen
  korkki, kermanvärinen etiketti, ei taustaa (hylätty P2 = vaalea tausta, liian huomiota herättävä joka rivillä tummassa tilassa).
  Käytössä rajausnapissa, listarivin pullomäärässä ja viinin sivun Kellarissa-otsikossa (`BOTTLE_ICO`, luokka `.bico`).
- Käyttäjä käyttää enimmäkseen iPadia ja iPhonea (Safari). Suunnittele mobiili edellä.
- **Kasvit** (13.12.2026): oma sivu `kasvit.html` samassa repossa ja Supabase-projektissa (huonekasvien kastelu ja lannoitus,
  koko perhe merkitsee kastelut). **Kaikki kasveja koskeva on tiedostossa `KASVIT.md`** – lue se, kun työ koskee kasveja, ja päivitä
  se kasvimuutosten yhteydessä. Keittokirjaan kuuluu siitä vain osio `kasvit` (`SECTIONS`, Hallinta), kuvake `kasvi` ja etusivun
  poistettava linkkilohko `KASVIT-LINKKI` (ks. Etusivu; lohko näyttää loman aikana "muistutukset tauolla").
  **Kasvien muistutukset** (14.12.2026): push-ilmoitukset, numero kuvakkeessa ja tilattava kalenteri. Supabase Edge Function `kasvit`
  (`supabase/functions/kasvit/`), pg_cron-tehtävä `kasvit-muistutus` (10 min välein), taulu `push_subs` ja `private.kasvit_cfg`,
  `sw.js` ja `kasvit.webmanifest` repon juuressa: ks. `KASVIT.md` → Muistutukset.
- **Koti** (14.12.2026): kodin hallintapaneeli, oma sivu `koti.html` ja oma kuvake (talo). Päivän katsaus, sää (Open-Meteo, paikkakunta
  taulussa `home_settings`), ateriat, kastelut, sähkön pörssihinta ja pyykkien halvin aika (15.12.2026, sähkönhintanyt.org), pakastimen ja
  kellarin huomiot sekä pikalinkit; kortit osioiden näkyvyyden mukaan. **Tekoälykoonti** (15.12.2026): Clauden ajastettu tehtävä "Kodin
  viikkokoonti" (sunnuntaisin 19.42) kirjoittaa koonnin tauluun `home_digest` `private.koti_digest_*`-funktioilla, osat näkyvät osioittain.
  **Kaikki Kotia koskeva on tiedostossa `KOTI.md`.** Keittokirjaan kuuluu siitä vain yläpalkin talolinkki `#kotiLink` (näkyy, kun sivu on
  avattu Kodista: `sessionStorage kv_koti`).

## Käyttäjä ja tehdyt päätökset

- Keittokirja on perheen omaan käyttöön. Ylläpitäjä (ainoa admin) on repon omistaja.
  Hän ei ole ohjelmoija: anna ohjeet vaiheittain ja selkokielellä, mieluiten iPadin Safarin näkökulmasta.
  Hän lähettää usein kuvakaappauksia, joten neuvo niiden perusteella.
- **Kaikki ilmaiseksi:** GitHub Free, GitHub Pages, Supabase Free. Älä ehdota maksullisia palveluita ilman painavaa syytä.
- **Yksityisyys:** reseptit, menut ja viinit vain perheelle (RLS). Julkinen repo on hyväksytty, koska vain koodi on julkista.
- **Oikeudet:** uusi jäsen saa oletuksena vain lukea. Admin antaa muokkausoikeuden Hallinta-sivulla. Admin saa aina muokata.
- **Osioiden näkyvyys (admin päättää, 11/2026):** admin voi piilottaa jäseneltä etusivun osioita (Arkiruoka, Viikonloppuherkut,
  Grilli, Vauvan ruoat, Menut, Viinikellari, Viikkosuunnitelma, Pakastin, Kasvit) Hallinta-sivulla. Piilotus on täysi: kortti, osoitteet ja haku pois, ja RLS estää datan
  latautumisen. Admin näkee aina kaiken. **Uusi jäsen ei näe oletuksena mitään** (käyttäjän päätös 11/2026): admin avaa osiot
  Hallinta-sivulla. Ennen muutosta lisätyt jäsenet näkevät kaiken. Grilli (30.11.2026) tuli näkyviin kaikille nykyisille jäsenille,
  joille oli avattu jokin osio. **Pakastin** (9.12.2026) on kotitalouden osio kuten viikkosuunnitelma: se piilotettiin jäseniltä, joilta
  viikko on piilotettu, muut näkevät sen. **Kasvit** (13.12.2026, oma sivu `kasvit.html`) samoin kuin pakastin.
- **Käyttäjä haluaa, että Claude tekee muutokset suoraan** (Supabase + push GitHubiin), ei tiedostojen siirtelyä.
- **Käyttöliittymäpäätökset, joita ei muuteta kysymättä:**
  - Etusivulla ylimpänä **🗓️ Viikkosuunnitelma** (käyttäjän päätös 11/2026, leveä kortti, jossa tämän päivän lounas ja päivällinen),
    sitten viisi korttia: Arkiruoka, Viikonloppuherkut, **Grilli** (30.11.2026, Menut-kortin paikalla), Viinikellari (käyttäjän nimeämä
    11/2026) ja niiden alla leveinä riveinä **Pakastin** (9.12.2026, Clauden valinta: leveä kortti kuten Vauvan ruoat, jottei puhelimen
    kahteen sarakkeeseen jää aukkoa; alarivillä "N pakkausta · poroa 2,1 kg · N ruokaa" ja "● Käytä pian: …") ja oma osio Vauvan ruoat
    (luokka `wide`: iPadilla molempien sarakkeiden levyinen).
    **Menut ovat Viikonloppuherkkujen alla** (käyttäjän päätös 30.11.2026, ennen oma etusivun kortti): valintasivun Menut-ruutu
    ("1 menu") avaa menulistan, takaisin → Viikonloppuherkut. Menut voi yhä piilottaa Hallinnassa. Jos jäseneltä on piilotettu
    viikonloppuherkut mutta ei menuja, Menut-kortti näkyy etusivulla Viinikellarin jälkeen (muuten menuihin ei pääsisi). **Puhelimessakin kahdessa sarakkeessa**
    (käyttäjän hyväksymä 22.11.2026: emoji kortin yläosassa, nimi ja määrä alla; Vauvan ruoat leveänä rivinä), jotta kaikki osiot
    näkyvät ilman vieritystä. "Viikonloppu&shy;herkut" saa tavuviivan kapealla näytöllä.
    Viikkosuunnitelman kortissa **klo 18 jälkeen myös huominen** (22.11.2026, `CARD_TOMORROW_HOUR`).
  - **Viikkosuunnitelma** (11/2026, ulkoasu hyväksytty Claude Design -luonnoksesta "Viikkosuunnitelma – luonnos"): viikko ma–su,
    joka päivä lounas ja päivällinen (myös arkena). Menneet päivät harmaina ja tiivistettynä (vain päivä + ruokien nimet),
    napautus avaa täyteen kokoon (käyttäjän toive). Tähteet: reseptiä lisätessä "Riittää 1 / 2 / 3 / 4 ateriaan" (neljäs
    vaihtoehto käyttäjän toive 1.1.2027; **4 vain itse valittuna**, ehdotus ja ruokaehdotukset enintään 3), ehdotus =
    annosmäärä ÷ perheen annosta per ateria (oletus 2), lisäateriat merkinnällä "🔁 tähteet" seuraaviin vapaisiin kotiaterioihin:
    **arkena (ma–pe) seuraavaksi päivälliseksi** (lounas syödään yleensä töissä tai lounasravintolassa), viikonloppuna myös
    lounaaksi. **Tähteet aina seuraavasta päivästä alkaen** (lounaalle valmistetun ruoan tähteitä ei samalle päivälle, käyttäjän
    päätös 11/2026; Riittää-sivulla saman päivän päivällisen voi valita itse). **La ja su päivällinen ovat omia ruokiaan**
    (la pääherkkupäivä ja viikon työläin illallinen, su iso satsi seuraavalle viikolle), joten tähteitä ei laiteta niille
    automaattisesti. **Perjantain päivällinen on tavallinen arkipäivällinen**: sille voi tulla tähteitä (käyttäjän päätös 11/2026,
    esim. torstain lounaan tähteet → pe päivällinen); jos se on tyhjä, sille ehdotetaan arkiruokaa tai nopeaa viikonloppuherkkua
    (ks. Ruokaehdotukset).
    **Siirto raahaamalla** (käyttäjän toive 11/2026): ruokaa tai ehdotusta pidetään hetki sormella ja raahataan toiselle aterialle;
    jos siellä on jo ruoka tai ehdotus, paikat vaihtuvat. **Tähteet seuraavat siirrettyä ruokaa** (käyttäjän päätös 18.11.2026, myös
    muokkaussivun Päivä/Ateria-siirrossa): tähde pysyy paikallaan, jos se on yhä valmistusta seuraavana päivänä tai myöhemmin ja
    enintään 2 pv päässä (4 ateriaan riittävällä ruoalla 3 pv, 1.1.2027); muuten se siirtyy seuraavaan vapaaseen kotiateriaan (samat säännöt kuin lisätessä: arkena päivällinen,
    viikonloppuna myös lounas, ei la/su päivällistä) 2 pv sisällä. **Jos vapaata ei ole, tähde menee lähimpään sopivaan ateriaan,
    vaikka siinä olisi jo ruokaa** (käyttäjän valinta; korjataan raahaamalla). Ilmoitus kertoo, minne tähteet siirtyivät (raahatessa
    jo ennen pudotusta, muokkaussivulla ennen tallennusta). Vain itse raahattu tähde estetään (punainen kortti + ilmoitus), jos se
    joutuisi ennen ruoan valmistusta tai yli 2 päivän (4 aterian ruoalla 3 päivän) päähän.
    **Tähteiden määrää voi muuttaa jälkikäteen** (käyttäjän toive 1.12.2026): suunnitellun ruoan muokkaussivulla (⋯) sama
    "Riittää 1 / 2 / 3 / 4 ateriaan" ja Ateriat-lista kuin lisätessä. Vähennys poistaa myöhäisimmät tähteet (sivu kertoo, mitkä poistuvat
    tallennettaessa), lisäys laittaa uudet tähteet samoilla säännöillä kuin lisätessä (seuraavat vapaat kotiateriat); jokaisen tähteen
    aterian voi vaihtaa valinnasta. Lisäys nostaa annosmäärän vähintään lisäyksen ehdotukseen (ateriat × annosta per ateria), vähennys ei
    muuta annoksia. Tähteen omalla muokkaussivulla linkki "Muokkaa: <alkuperäinen ateria> ›".
    **Tyhjä ateria yhtenä rivinä kaikkina päivinä** (arkilounas käyttäjän hyväksymä 22.11.2026, arkipäivällinen ja viikonloppu 7.12.2026:
    koko viikko yhtenäinen ja lyhyempi puhelimessa): otsikkorivillä 💡 ja +, ei katkoviivalaatikkoa.
    **Päivän muistiinpano päivän nimestä** (7.12.2026: erillinen 📝-kuvake joka päivässä poistettiin, muistiinpanoja ei ollut käytetty;
    raahausohjeessa maininta). **Ruoan lisäys** (7.12.2026): lisäyssivulla oma järjestys, oletus **Suosikit ensin** (valmistuskerrat,
    Top-lista painottaa), rivillä "Viimeksi 4.12. (3 pv sitten) · 3 kertaa" / "Suunnitelmassa huomenna" ja rivin oikealla **+** = lisää
    suoraan ehdotetuilla tähteillä (ohittaa Riittää-sivun; rivin napautus avaa sen kuten ennen). **Kumoa vahvistuskysymysten tilalle**
    (7.12.2026): lisäys (+, Riittää-sivu, ehdotusten hyväksyntä), siirto (raahaus, muokkaussivu), tallennus ja poisto näyttävät 8 s
    ilmoituksen, jossa Kumoa; poisto ilman "Poistetaanko?"-kysymystä, tähteellisellä ruoalla napit "Poista ruoka ja tähteet" / "Poista vain
    ruoka (tähteet jäävät)". Kumoa palauttaa myös poistetun ruoan ostoslistan rastit ja ehdotukset. **iPadilla viikko sarakkeisiin** (22.11.2026): ≥ 760 px kaksi saraketta,
    vaakatasossa ≥ 1100 px kolme (sivun leveys 1160 px). **Tänään aloittaa uuden rivin** (käyttäjän hyväksymä 5.12.2026: matala
    tiivistetty pe ja korkea la samalla rivillä jättivät ison aukon): menneet päivät ovat ylhäällä omana lohkonaan, täydet päiväkortit
    vierekkäin (`.v-plan .days .day.now { grid-column-start: 1 }`). Parittomasta menneiden määrästä jää matala aukko viimeisen viereen.
    Vain muokkausoikeudella voi muokata. Toiveet myöhemmin (backlog).
  - **🛒 Ostoslista** (15.11.2026, käyttäjän toive): perhe tekee ostokset S-kauppojen ostoslistalla (kaupassa ja välillä
    tilaamalla). S-kauppoihin ei ole avointa rajapintaa, joten keittokirja kokoaa listan, josta S-kauppojen lista tehdään käsin.
    Avataan viikkosuunnitelman otsikon vierestä (pilleri "🛒 Ostoslista", kaikille myös ilman muokkausoikeutta). Päivät valitaan
    chipeistä: tarjolla tänään (tai tulevan viikon maanantai) + 13 pv ne päivät, joilla on suunniteltu ruoka; oletuksena seuraavat
    7 päivää. **Tähteitä ei lasketa erikseen** (alkuperäinen rivi suunnitellulla annosmäärällä riittää), vesi jätetään pois.
    Kaksi näkymää: **Resepteittäin** (kortti per ruoka, ainekset skaalattuina kuten reseptisivulla, "✓ Kaikki") ja **Osastoittain**
    (ennen "Kaikki A–Ö"; samat ainekset yhteen laskettuina, lähdereseptit pienellä; **ryhmitelty kaupan osastoihin** 22.11.2026:
    🥦 Hedelmät, vihannekset ja yrtit · 🥩 Liha, kana ja kala · 🧀 Maito, juusto ja munat · 🍝 Pasta, riisi, jauhot ja leipä ·
    🥫 Säilykkeet ja kastikkeet · 🧂 Mausteet, öljyt ja etikat · 🛒 Muut; osaston sisällä aakkosjärjestys; kopioitu lista samoin). Rasti = aines on jo kotona tai lisätty S-kauppojen listaan
    (yliviivaus). **Osastoittain-näkymässä rastitetut siirtyvät listan loppuun** väliotsikon "✓ Rastitetut · N" alle (käyttäjän
    toive 16.11.2026, toteutettu 17.11.2026; rastin poisto palauttaa rivin aakkosjärjestykseen ylös); Resepteittäin rivit pysyvät paikallaan. **Rastit ovat koko perheen yhteisiä** (käyttäjän päätös 17.11.2026, ettei samaa osteta
    kahdesti; ennen vain laitteella): tietokannassa (`shop_checks`), näkyvät kaikilla laitteilla ja päivittyvät auki olevalle listalle
    10 s välein. **Rastia saa muuttaa jokainen, joka näkee viikkosuunnitelman, myös ilman muokkausoikeutta** (lista on kaupassa
    kaikkien käytössä). "Poista rastit" poistaa ne koko perheeltä. 🔍 rivin oikeassa
    reunassa avaa S-kauppojen haun tuotteelle (`s-kaupat.fi/hakutulokset?queryString=…`). 📋 Kopioi lista / Jaa… (iOS:n
    jakovalikko: Muistiinpanot, Viestit) ottaa mukaan vain rastittamattomat.
    **Yhteishyvä-linkki** (käyttäjän toive 15.11.2026): Yhteishyvän reseptisivulta ainekset voi lisätä S-ostoslistaan. Jos reseptin
    lähde on yhteishyva.fi-linkki, Resepteittäin-kortissa on nappi "🛒 Lisää S-ostoslistaan Yhteishyvästä ↗" (+ vihje valita siellä
    suunniteltu annosmäärä). Napautus avaa reseptin Yhteishyvässä ja **merkitsee kaikki reseptin ainekset kerätyiksi** (kortissa
    "✓ Lisätty S-ostoslistaan Yhteishyvän kautta su 15.11. · Avaa ↗", ↺ Peru poistaa merkinnän). Osastoittain-näkymässä samat linkit
    omassa kortissa ylimpänä, ettei samoja aineksia lisätä kahdesti.
    **Perusaineet** (käyttäjän toive 15.11.2026): koko perheen yhteinen lista aineksista, jotka ovat aina kotona (oletus: suola,
    sormisuola, merisuola, mustapippuri, pippuri, öljy, oliiviöljy, rypsiöljy, sokeri, vehnäjauho). Ne näkyvät ostoslistalla valmiiksi
    rastitettuina ja 🏠-merkillä; jos jokin on loppu, rastin voi poistaa (muistetaan laitteella). Paneeli "🏠 Perusaineet merkitty
    valmiiksi: …" listan yläpuolella; Muokkaa (muokkaajalle; lukijalle Näytä): poisto ✕, lisäys kentästä ja "Lisää tältä listalta"
    -ehdotukset. Vertailu tarkka (pääsana perusmuodossa), jotta esim. seesamiöljy ei mene öljystä.
  - **Ruokaehdotukset** (11/2026, käyttäjän päätökset): "💡 Ehdota ruokia" täyttää viikon tyhjät päivälliset ja viikonlopun
    lounaat (tänään ja tulevat) ehdotuksilla. **Arkilounaita ei ehdoteta automaattisesti** (syödään töissä), vain 💡-napista,
    joka on jokaisessa tyhjässä ateriassa "+ Lisää" -napin vieressä. Ehdotuskortissa ✓ Hyväksy, ↻ Toinen (näyttää heti toisen)
    ja oikeassa yläkulmassa "Jätä tyhjäksi ✕" (ei ehdotusta, esim. syödään muualla; kohta jää tyhjäksi), ylhäällä
    "✓ Hyväksy kaikki". **Reseptin voi katsoa ennen hyväksyntää** (käyttäjän toive 15.11.2026): ehdotuksen nimen tai 📖-napin
    napautus avaa reseptin ehdotetulla annosmäärällä, ja sen yläosassa on ehdotuspalkki (päivä, ateriat, tähteet, ✓ Hyväksy,
    ↻ Toinen = seuraava ehdotus samaan paikkaan suoraan reseptinä, "Säädä annoksia ja tähteitä ›" = Riittää-sivu).
    **Perjantaina arkiruokaa tai nopea herkku; lauantai on pääherkkupäivä ja viikon työläin illallinen**
    (viikonloppuherkkuja la–su päivälliselle; **perjantain päivälliselle myös nopeita viikonloppuherkkuja**, käyttäjän pyyntö
    13.12.2026: illallinen tai pasta, valmistusaika enintään 30 min, esim. pizza tai nopea pasta, painotus ×2 arkiruokaan nähden;
    hitaat herkut ja reseptit ilman valmistusaikaa jäävät viikonlopulle); lounaiksi kevyttä ja nopeaa (myös viikonloppuna; ei työlästä lounasta ja
    päivällistä samana päivänä). **Sunnuntain päivällinen ehdotetaan 3 aterialle** isona satsina, joka riittää seuraavalle viikolle
    (tähteet maanantain ja tiistain päivällisiksi). Ehdotuksen tähteet näkyvät samalla korostusvärillä kuin ehdotus.
    Rivitasolla pyydetyn ehdotuksen tähteet tulevat heti näkyviin: hyväksytyt ruoat pysyvät paikallaan, hyväksymätön ehdotus
    siirtyy seuraavaan samanlaiseen paikkaan (arkiruoka ei siirrä la–su illallista; pe päivällinen on arkipäivällinen).
    Ehdotukset ovat vain ehdottajan laitteella, kunnes ne hyväksytään (koko perheelle näkyvät ehdotukset = Toiveet, backlog).
    **Kevyt sesonkipainotus** (käyttäjän pyyntö 30.11.2026, "kevyt"): tuoreet sesonkiraaka-aineet aineksissa (kantarellit, suppilovahverot,
    herkkutatit, parsa, raparperi, uudet perunat, ravut, villiyrtit, mansikat, mustikat, kotimaiset tomaatit, kesäkurpitsa, kurpitsa, puolukat,
    karpalot, juurekset, riista, muikut) painottavat ehdotusta kaudella ×1,3, ja kortissa lukee vihreällä "Sesongissa: kantarellit". Vain
    kaudella tuoreena saatavat (metsäsienet, parsa, raparperi, uudet perunat, ravut, villiyrtit) kauden ulkopuolella ×0,8. Keitot ja padat
    talvella (marras–maalis) ×1,15, kesällä (kesä–elo) ×0,85. Säilykkeet, pakasteet ja kuivatut eivät ole sesonkia (tomaattimurska ≠ tomaatti).
    **Unohtuneet suosikit** (käyttäjän valinta 1.12.2026): Top-listan reseptit ja usein tehdyt (≥ 3 kertaa), joita ei ole syöty 6 viikkoon
    ennen ehdotettua päivää, ×1,3 ja kortissa "Unohtunut suosikki: viimeksi 2 kk sitten". Top-resepti, jota ei ole syöty koko historian
    aikana, lasketaan mukaan vasta, kun historiaa on yli 6 viikkoa (alkaen 11.11.2026), koska aiemmista kerroista ei ole tietoa.
  - **Arkiruoka avautuu valintasivuna** (hyväksytty 11/2026): 2 saraketta ruutuja (iPadilla 3), emoji + nimi + määrä:
    Top-lista, Uusi, Kana, Liha, Poro, Kala, Kasvis, Keitot, Pastat, Lisukkeet, Kastikkeet, **Leivonta** + leveä "Kaikki arkiruoat".
    **Leivonta** (käyttäjän pyyntö 19.12.2026: "Tehdään arkiruokiin leivonta-osio"): ryhmä tagilla `leivonta`, kuvake leipä (`leipa`).
    Leivonnaisia ei ehdoteta viikkosuunnitelmaan aterioiksi (`NOT_MAIN`) eikä niille näytetä Viiniksi-osiota (`NO_WINE`).
    Tyhjät ryhmät piilotetaan, **paitsi Top-lista ja Uusi, jotka näkyvät aina** (myös "0 reseptiä") kahtena ensimmäisenä ruutuna
    (käyttäjän toive 30.11.2026: kun kortit eivät vaihtele paikkaa, navigointi on miellyttävämpää; tyhjässä ryhmässä ohjeteksti).
    Ryhmän listassa ylhäällä "← Arkiruoka" ja päärajaukset yhdellä pyyhkäistävällä rivillä.
  - **Grilli** (käyttäjän päätös 30.11.2026, Clauden ehdotuksen mukaan): oma etusivun osio ja reseptikategoria `grilli`, kuvake
    pallogrilli (piirretty samaan tyyliin kuin pata) tavallisella sävyllä, ei punaisena (käyttäjän toive 30.11.2026: neutraalimpi;
    musta kaasugrilli -luonnokset A/B/C hylättiin, vanha muoto jäi). **Kuten vauvan ruoat:** osiossa voi olla pelkkiä grillireseptejä
    (kategoria Grilli), ja muun reseptin voi lomakkeen ruudulla "Näytä myös grillissä" näyttää lisäksi Grillissä (esim. entrecôte
    Viikonloppuherkuissa ja Grillissä). Aluksi tavallinen lista ilman valintasivua; päärajaukset pyyhkäistävällä rivillä: Top, Uusi,
    Liha (nauta/lammas/poro), Kana, Kala, Kasvis, Lisukkeet, Marinadit ja kastikkeet (tyhjät piilossa). Ruutuvalintasivu (`GRID`) vasta,
    kun reseptejä on enemmän. **Grilliruokia ehdotetaan viikkosuunnitelmaan vain touko–syyskuussa** (omat ja ristiinmerkityt).
  - **Viikonloppuherkut avautuu samanlaisena valintasivuna** (käyttäjän pyyntö 11/2026): Top-lista, Uusi, Alkuruoka,
    Illallinen, Makeat, Poro, Liha, Kala, Kasvis, Pastat, Lisukkeet, **Menut viimeisenä** (linkki menulistaan; käyttäjän toive 30.11.2026,
    pysyvä paikka) + leveä "Kaikki viikonloppuherkut". Top-lista ja Uusi aina näkyvissä kuten arkiruoassa.
  - Vauvan ruoissa ja Grillissä (ei valintasivua) päärajaukset aina näkyvissä (tyhjät rajaukset piilossa 30.11.2026 alkaen, paitsi Top ja Uusi, jotka näkyvät aina). Pikatagit aina piilossa "🏷 Tagit" -napin takana.
  - **Reseptien järjestys** (11/2026, käyttäjä valitsi "molemmat"): jokaisen oma lajitteluvalinta listan yläpuolella
    (Uusimmat ensin / Oma järjestys / Aakkosjärjestys / Vanhimmat ensin / Nopeimmat ensin / **Useimmin tehdyt ensin** (käyttäjän
    valinta 1.12.2026: valmistuskerrat syöntihistoriasta, tasatilanteessa viimeksi syöty ensin; vain jos viikkosuunnitelma näkyy)) + oma yhteinen järjestys, jota
    muokkaajat raahaavat (↕ Järjestä näkyy vain Oma järjestys -valinnassa). **Oletus kaikissa listoissa Uusimmat ensin**
    (käyttäjän päätös 11/2026). Uusimmat/Vanhimmat = lisäyspäivä `added_on`; ilman päivää olevat loppuun.
  - **Valmistusaika** (11/2026): alle 60 min minuutteina ("45 min"), 60 min tai yli tunteina puolen tunnin tarkkuudella
    aina ylöspäin pyöristäen (käyttäjän päätös; 60 → "1 h", 65 → "1,5 h", 160 → "3 h") listarivillä ja reseptisivulla (`fmtTime(m)`). Lomakkeessa aika syötetään minuutteina.
  - **Lisäyspäivä** (11/2026): reseptisivulla "📅 Lisätty 18.1.2023", lomakkeessa kenttä Lisäyspäivä (uudelle tänään),
    **listarivillä ei päivää** (käyttäjän päätös 22.11.2026: ei tuo lisäarvoa; Uusimmat/Vanhimmat ensin -järjestys toimii silti).
  - **Viimeksi syöty** (käyttäjän pyyntö 30.11.2026): reseptisivun metarivillä "Viimeksi syöty 21.11. (9 pv sitten) · 2 kertaa"
    (tähteetkin ovat syömistä; kerrat = valmistuskerrat ilman tähteitä; vuosi näkyy, jos eri kuin tämä vuosi) ja "Viikkosuunnitelmassa
    la 5.12." / "tänään" / "huomenna", jos resepti on tulossa. Vain, jos viikkosuunnitelma näkyy käyttäjälle. Historia alkaa
    viikkosuunnitelman käyttöönotosta 11.11.2026. **Syöntipäivä lisätään jälkikäteen viikkosuunnitelman kautta** (mennyt päivä → + Lisää,
    Riittää 1 ateriaan; käyttäjän päätös 14.12.2026: ei erillistä nappia reseptisivulle eikä Merkitse kokeilluksi -kysymykseen, harvinainen
    tapaus). **Syöntihistoria säilytetään kokonaan** tietokannassa (meal_plan-rivejä ei poisteta),
    myöhempiä tilastoja varten; poistetun reseptin rivit jäävät nimellä (`recipe_id` → null, `title` säilyy).
  - **Top-listaehdokkaat** (käyttäjän valinta 1.12.2026): Top-listan ryhmässä/rajauksessa (arkiruoka, viikonloppuherkut, grilli, vauvan
    ruoat) listan alla muokkaajalle osio "Usein tehdyt, ei Top-listalla": saman kategorian reseptit, jotka on tehty vähintään 3 kertaa
    (viimeksi vuoden sisällä) mutta eivät ole Top-listalla, enintään 10, rivillä "Tehty 4 kertaa · viimeksi 13.11." ja "+ Top-listalle".
    Ilman ehdokkaita lyhyt selitys. Lukijalle ei näy.
  - **Syöntitilastot** (käyttäjän valinta 1.12.2026: avautuu napista viikkosuunnitelman alaosassa, oma sivu `#/viikko/tilastot`, kaikille
    jotka näkevät viikkosuunnitelman): aikaväli 12 kk / Koko historia (muistetaan laitteella); ruudut ateriaa viikkosuunnitelmassa · eri
    reseptiä · uutta reseptiä kokeiltu (historian aikana keittokirjaan lisätty ja tehty) · aterioista tähteitä %; **Mistä ateriat tulevat**
    (9.12.2026: taulukko Lounaat / Päivälliset / Kaikki, osuudet riveittäin Resepti · Tähteet · Valmisruoka · Oma merkintä · Syöty muualla;
    jokainen lounas ja päivällinen historian alusta eiliseen, **tyhjä ateria = syöty muualla**, koska käyttäjä ei merkitse ulkona syötyjä;
    taulukko alkaa aikaisintaan 11.11.2026 (viikkosuunnitelman käyttöönotto), vaikka sitä aiempia aterioita lisättäisiin jälkikäteen;
    käyttäjän päätös 14.12.2026: sitä aiempi historia ei ole tyhjien aterioiden osalta eheä);
    Eniten tehdyt (10, valmistuskerrat; valmisruoat tavallisina riveinä merkillä "valmisruoka", omat merkinnät harmaina; reseptin nimi avaa
    reseptin), Pääraaka-aineet (kala, kana, liha, poro, kasvis, muu tagien mukaan; valmisruoat mukana), Kuukausittain-taulukko (ateriat,
    valmisruoat jos niitä on, pääraaka-aineet; uusin ensin) ja päivällisten keskimääräinen valmistusaika arkena / viikonloppuna (ei valmisruokia).
    Tähteet eivät ole valmistuskertoja.
  - **Valmisruoat** (käyttäjän päätökset 9.12.2026): käsin lisätyt ateriat ilman ohjetta (esim. kalapuikot) voi tallentaa valmisruoaksi, jotta
    ne muistetaan ja lasketaan tilastoihin. **Yksi tyyppi "valmisruoka"** (ei erikseen kotiruokaa ilman ohjetta eikä ulkona syötyä).
    Pääraaka-aine **kala, kana, liha, kasvis tai muu** (ei poroa). Ruoan lisäyssivun kentässä "Valmisruoka tai oma merkintä": valmisruoat
    chipeinä kentän alla (useimmin syödyt ensin, suodattuvat kirjoitettaessa), napautus lisää heti (ilmoitus + Kumoa); uusi nimi +
    pääraaka-aine = uusi valmisruoka, ilman pääraaka-ainetta tavallinen oma merkintä (vapaa teksti, esim. Pyttipannu, johon lisätään
    myöhemmin ohje); sama nimi (kirjainkoko ja välit ohitetaan) = olemassa oleva valmisruoka. Eivät näy reseptilistoissa, etusivun haussa,
    ruokaehdotuksissa eikä viinien ruokaparissa. Viikkosuunnitelmassa pääraaka-aineen kuvake + "valmisruoka"; muokkaussivulla nimi ja
    pääraaka-aine (muuttuvat kaikkiin merkintöihin) ja "Poista valmisruoka valikosta" (merkinnät jäävät omiksi merkinnöiksi). Oman merkinnän
    muokkaussivulla pääraaka-aineen valinta muuttaa sen valmisruoaksi. **Ostoslistalla** valmisruoka on oma rivinsä (nimi). Ruokaehdotusten
    pääaines-tasapaino ottaa suunnitellut valmisruoat huomioon (kalapuikot = kalaa).
  - **Jaa resepti** (käyttäjän pyyntö 30.11.2026, backlogin "Clauden ehdotuksia"): reseptisivun alaosan napeissa "Jaa…" (jakokuvake,
    kaikille myös ilman muokkausoikeutta; järjestys Top · Jaa… · Muokkaa) avaa iOS:n jakovalikon: nimi, kuvaus, annokset · aika, ainekset
    (valitulla annosmäärällä, väliotsikot), ohje numeroituna, muistiinpanot ja lähde tekstinä. Vauvan ruoista avattuna mukana vauvaohje
    ja -merkinnät. Ilman jakovalikkoa (tietokone) nappi on "Kopioi resepti".
  - **Tarjoile tämän kanssa** (käyttäjän toive 1.1.2027: lisukkeen ohje helposti pääruoan yhteyteen, "esim. linkki"; ulkoasu Clauden valinta):
    pääruoan reseptisivulla aineslistan alla (puhelimessa juuri ennen ohjetta) kortti "Tarjoile tämän kanssa", jossa lisukkeen nimi, aika ja
    annokset. Napautus avaa lisukkeen **samalla annosmäärällä** (ei, jos lisuketta jo kokataan); lisukkeen sivulla vastaavasti "Kuuluu
    reseptiin" → pääruoka. Molempia voi kokata yhtä aikaa (kokkaustila säilyy kummassakin). Valitaan lomakkeen valikosta "Tarjoile tämän kanssa".
    **Viikkosuunnitelmassa ja ostoslistalla** (käyttäjän hyväksymä luonnos 1.1.2027 + toive lisukkeen vaihdosta): Riittää-sivulla "Lisää myös",
    jossa linkitetty lisuke on **valmiiksi valittuna**; napautus poistaa valinnan, **Vaihda** avaa valikon (lisukkeet ensin, sitten muut
    reseptit) ja "+ Toinen lisuke…" lisää (enintään 5). Ilman linkkiäkin pääruoalle voi valita lisukkeen ("+ Valitse lisuke…"). Vaihto koskee vain
    tätä ateriaa, ei reseptin linkkiä. Sama valinta ⋯-muokkaussivulla (otsikko "Lisuke"). Viikossa lisuke on pääruoan alla rivinä "+ Nimi · 1,5 h"
    (napautus avaa lisukkeen pääruoan annosmäärällä), ei tähdepäivillä. Lisuke seuraa pääruokaa siirrossa, poistossa ja Kumoa-toiminnossa.
    Lisäyslistan **+** ja hyväksytty ruokaehdotus ottavat linkitetyn lisukkeen mukaan automaattisesti. Ostoslistalla lisuke on oma korttinsa heti
    pääruoan jälkeen ("· lisuke"), ja pääruoan aineslistan rivi, jossa lisuke on nimeltä, jää silloin pois. Tilastoissa lisukkeet ovat mukana
    eniten tehdyissä, eri resepteissä ja kokeilluissa, eivät aterioina.
  - **Reseptirivi** (käyttäjän päätös 22.11.2026): ei kuvaa eikä emojia rivin alussa; nimi ja alla aika · tagikuvakkeet, **Top-listan ⭐
    emojirivin viimeisenä**. Oikeassa reunassa menumerkki ja **reseptin oma kuva, jos sellainen on** (56 px). Kaikissa reseptilistoissa
    (kategoriat, etusivun haku, menun reseptit, ruoan lisäys). Menumerkki myös reseptin oikeassa yläkulmassa.
  - **Kuvakkeet viivoina, ei emojeja** (Claude Design -luonnos "Keittokirjan kuvakkeet – tyyliehdotukset"; käyttäjä valitsi ensin
    A = ohut viiva, samana päivänä 26.11.2026 vaihtoi **B:hen = viiva + lämmin terrakottasävy** kuvakkeen sisällä; C värilaatat ja D värikäs
    kuvitus eivät käytössä). **Etusivun pata, kalenteri, viinilasi ja tuttipullo punaisin alueineen kuten D:ssä** (käyttäjän toive;
    sävy logon punaisen mukaan, viinilasissa viininpunainen; nämä kuvakkeet ovat punaisia kaikkialla). Omat piirretyt kuvakkeet (56 kpl 26.11.2026, sittemmin lisää) tekstin
    värillä kaikkialla: etusivun osiot, tagit, valintasivut, napit, ostoslistan osastot, viinimerkinnät. **Mahdollisuus vaihtaa toiseen
    tyyliin säilytetään** (käyttäjän toive): `ICON_STYLE` = "A"/"B"/"C"/"D" yhdessä kohdassa. Viikkosuunnitelman ruokarivillä viivakuvake
    neutraalilla laatalla (A-esimerkin mukaan). Ilmoitukset, valikot (`<option>`) ja kopioitu ostoslista ovat tekstiä ilman kuvakkeita.
    Ennallaan (aiemmat erilliset valinnat): pata-logo, kellarikartan kuvake ja Kellarissa-pullomerkki sekä tähtiarviot (★).
  - **Tagit listarivillä pelkkinä kuvakkeina** (käyttäjän toive 11/2026, esim. kanan kuva = kana). Tagit-valinnassa, lomakkeessa ja
    reseptisivulla kuvake + nimi, jotta merkitykset oppii. **Päärajaus-chipit (yläbanneri) pelkkinä kuvakkeina** (11/2026),
    "Kaikki" tekstinä, Tagit-nappi tagikuvake + ▾ (valittu tagi: tagi + sen kuvake + ▴).
  - Kuvitetut menut näytetään täsmälleen suunnitellun näköisinä. Ei uudelleenpiirretä.
  - **Viinin sivulla oma arvio ja lähteen arvio päällekkäin** (käyttäjän toive 13.11.2026, ennen rinnakkain): yksi kortti, ylempänä
    Oma arvio, alla lähde (Viinilehti), tähdet samassa sarakkeessa vertailua varten. **Lähteen arviosta vain tähdet** (ei "Tyylikäs
    huippuviini" -tekstiä); jos arvio on toisesta vuosikerrasta, pelkkä vuosi suluissa "★★★★ (2015)"; palkinto perään " · pronssi, …".
    Alla linkki "Avaa arvio". **Viinilehden merkinnät pieninä pilleinä** (13.11.2026): "Luonteikas viini", juotavuus (🍷 Valmis juotavaksi /
    ⏳ Valmis, mutta kehittyy / 🌱 Kehittyy varastoinnin myötä) ja hinta-laatusuhde (käyttäjän valinta 13.11.2026: 💎 Löytö ja
    💎 Edullinen ostos, ⚖️ Laatu vastaa hintaa, 💸 Kallis) tähtien alla, Viinilehden järjestyksessä.
  - **Termi on kellari, ei kaappi** (käyttäjän toive 13.11.2026): Kellarissa, Kellarikartta, pulloja kellariin; kaapin 🗄️-emoji pois
    (Kellarissa = oma pullomerkki `pullo.svg`, Kellarikartta = oma pyramidikuvake `kellarikartta.svg`). Tietokannan status `kaapissa` ja osoitteet `#/viinit/kaappi…` ennallaan (eivät näy käyttäjälle).
  - **Viinilistan järjestys** (käyttäjän päätös 13.11.2026, lopullinen): juontipäivän mukaan, uusin ensin; jos juontipäivää ei
    tiedetä, ostopäivä (kellarin pulloilla ostopäivä). **Juontipäivä ja ostopäivä erikseen:** Vivinon skannauspäivä on ostopäivä
    (skannattu ostaessa), ei juontipäivä; sitä ei kopioida juontipäiväksi (järjestys on sama ilman arvattua juontipäivää).
  - **Uuden viinin jälkeen avautuu "Pulloja kellariin"** (käyttäjän toive 13.11.2026), mutta se on helppo ohittaa: lomakkeen
    yläpuolella "✓ Viini tallennettu. Lisätäänkö pulloja kellariin?" + Ohita (→ viinin sivu) ja 🍷 Juotu muualla (esim. ravintola
    → Lisää juontikerta).
  - **Juontihistoria** (käyttäjän toive 13.11.2026): mukana saman viinin muiden vuosikertojen juontikerrat, vuosikerta suluissa
    päivämäärän perässä ("31.12.2025 (2021)"; kaikilla riveillä, jos joukossa on muu vuosikerta). Juontipäivä lihavoituna vain, jos
    se tiedetään (ei "Päivä ei tiedossa" -tekstiä); ostotiedot omalla harmaalla rivillä "ostettu 9.1.2026 · Alko".
  - **Viinikellari, versio 1** (käyttäjän valinta 12.11.2026, "ryhmä 1"; muut viini-ideat toteutettiin versiossa 2, ks. alla): viinikaappi **5 hyllyä ×
    3 pulloa** (hylly 1 = ylin, paikka 1 = vasen), yleensä 5–10 pulloa, ostot pääosin Alkosta (ostopaikan oletus "Alko").
    Pullomäärä listalla (pullomerkki + 2) ja rajaus Kellarissa / Avatut / kaikki (**oletus koko lista**, käyttäjän toive 13.11.2026). **Listan rajaukset tiiviisti**
    (käyttäjä valitsi vaihtoehdon A 13.11.2026; hylätty B = kaksi valikkoa): Kellarikartta pienenä nappina (pyramidikuvake) otsikon vieressä,
    yksi pyyhkäistävä rivi: Kellarissa (pullomerkki) + pullomäärä ja 🍷 Avatut (käyttäjän nimeämä 13.11.2026, ennen Juodut; = viinit, joilla on juontikerta,
    sama viini voi olla myös kaapissa; **avattujen määrä = eri viinit vuosikerroittain, näkyy vain valitussa napissa "🍷 Avatut 41"**,
    käyttäjän valinta 13.11.2026; nimi näkyy vain valitussa, valitun napautus = kaikki viinit) | viinityypit
    värimerkkeinä (valitussa myös nimi, uusi napautus poistaa); **kuohuviinit ja jälkiruokaviinit samassa merkissä** (käyttäjän toive).
    Listarivillä tyypin edessä sama värimerkki (opettaa värit). **Listarivillä alue ilman sulkuosaa** (käyttäjän toive 13.11.2026:
    "Toscana (Brunello di Montalcino)" → "Toscana"; koko alue viinin sivulla). **Oma arvio iPhonella pystyssä rivin oikeassa
    reunassa** (käyttäjä valitsi vaihtoehdon D 13.11.2026; hylätyt: A "★ 4", B tähdet metarivillä, C ei tähtiä listalla), pullomäärä
    tähtien vasemmalla; iPadilla tähdet vaakarivissä pullomäärän alla kuten ennen. **🍷 Avaa pullo** kysyy
    päivän, tilaisuuden, tähdet ja muistiinpanon → pullo siirtyy juontihistoriaan. **Kellarikartta** 5 × 3 -ruudukkona (napautus
    avaa viinin, tyhjä paikka → valitse viini → pullot samaan paikkaan). **Ruudussa pullon kuva himmeänä tekstin taustalla**
    (käyttäjä valitsi vaihtoehdon A 12.11.2026; hylätty B = kuva ruudun yläosassa ja nimi alla). **Pullon siirto raahaamalla**
    (käyttäjän toive 12.11.2026, kuten viikkosuunnitelmassa): pitkä painallus → raahaus toiseen paikkaan; varattuun paikkaan
    pudotettu pullo vaihtaa paikkaa. Myös "Ilman paikkaa" -listan viinin voi raahata kellariin. Ostotiedot pullokohtaisesti (päivä, paikka, hinta) ja
    Alkon tuotenumero + linkki viinille. Viinin oma arvio = uusimman tähdillä arvioidun juontikerran tähdet.
  - **Viinikellari, versio 2** (30.11.2026, käyttäjän pyyntö "tehdään viinikellarin kehitykset" = kaikki backlogin viini-ideat;
    ulkoasu Clauden valinta, käyttäjä voi pyytää muutoksia). Kellari on **viinikaappi, tasainen 12 °C** (käyttäjän tieto 30.11.2026):
    juomaikkunoita ei lyhennetä huoneenlämmön takia.
    **Juomaikkuna** "Parhaimmillaan 2024–2032" viinin sivulla otsikon alla ja merkki (piste + teksti, ei pelkkä väri): vihreä **Juo nyt**,
    keltainen **Odota** (ennen ikkunaa), punainen **Juo pian** (ikkunan viimeinen vuosi) / **Ohittanut parhaan** (ikkuna ohi). Merkki vain
    kellarin viineille: listarivin kolmas rivi ("● Juo nyt 2024–2032"), kellarikartan ruudun oikea yläkulma (piste + selite kartan alla),
    viinin sivu (+ lyhyt ohje Odota/Juo pian -tilassa). **Etusivun Viinikellari-kortissa "● Juo pian: N pulloa"** vain, kun sellaisia on.
    Claude arvioi ikkunan viiniä lisätessään (ks. Viinien lisääminen); käyttäjä voi muuttaa sen lomakkeessa.
    **Säästetään** = pullokohtainen merkintä (juhla tai vuosi, esim. "Syntymäpäivä 2030"): pullolomakkeessa kenttä (vain yhdelle pullolle;
    usean pullon lisäyksessä piilossa), viinin sivulla lahjapaketti + "Säästetään: …" ja punainen huomautus, jos vuosi on juomaikkunan
    jälkeen; kellarikartassa lahjapaketti ruudun vasemmassa yläkulmassa. **Säästettyä pulloa ei ehdoteta** reseptille eikä viikkosuunnitelmaan,
    mutta se lasketaan Juo pian -varoitukseen. Avattaessa juhla tulee valmiiksi tilaisuudeksi ja merkintä poistuu.
    **Ruoka ja viini:** reseptisivulla ohjeen/muistiinpanojen jälkeen osio **Viiniksi**: viinityyppi (esim. "Täyteläinen punaviini"),
    **Kellarista sopisi** (enintään 3 pulloa: pian juotavat ensin, sitten parhaiten sopivat, sitten aikaisimmin päättyvä ikkuna; rivillä merkki ja
    hylly/paikka) ja **Juotu tämän kanssa** (juontikerrat, joiden ruoka on tämä resepti). Ei kastikkeille, marinadeille, lisukkeille, leivonnaisille eikä vauvan
    ruoille. **Lauantain päivälliselle** (tänään tai tulevat) viikkosuunnitelmassa katkoviivarivi "🍷 Kellarista: Brunello di Montalcino 2019" ensimmäisen
    reseptin alla (napautus avaa viinin). **Avaa pullo / juontikerta** -lomakkeessa "Ruoka keittokirjasta" (valikko: viikkosuunnitelman ruoat
    ±1 pv, sitten kaikki reseptit; valmiiksi juontipäivän päivällinen). Viinin sivulla **Sopii**-rivi (ruokien kuvakkeet) ja kellarin viineille
    **Ruoaksi keittokirjasta** (enintään 5 sopivaa reseptiä); juontihistorian rivillä ruoka linkkinä.
    **Tilastot** Kellarikartta-sivun alaosassa (ei omaa sivua, ettei viinilistan otsikkoriville tule lisänappeja): ruudut pullot · kellarin arvo ·
    täyttöaste · juotu 12 kk, pylväslistat juomaikkunat, maat, rypäleet, tyypit ja juontikerrat vuosittain.
    **Viinien ostoslista** = rajausrivin kolmas nappi (ostoskärry + määrä, Kellarissa- ja Avatut-nappien jälkeen): listalla viinit, joilla
    `to_buy` (osta uudelleen tai toive = viini ilman pulloja). Yläosan kortissa Kopioi lista / Jaa…, alla **"Osta uudelleen? Parhaiksi
    arvioimasi"** (oma arvio ★4–5, ei kellarissa eikä listalla, sama viini kerran) + "+ Listalle". Viinin sivulla "Lisää ostoslistalle" /
    "Poista ostoslistalta" (muokkaajalle) ja merkki "Ostoslistalla". **Kun viinin pullo lisätään kellariin, viini (kaikki vuosikerrat) poistuu
    ostoslistalta** (ilmoitus).
  - **Tarjoilulämpötila ja paras lasi** (käyttäjän pyyntö 1.1.2027): viinin sivun tiedoissa ennen ruokaparia "Tarjoillaan 16–18 °C" ja
    "Lasi" = käyttäjän omista laseista viinille paras (yleislasin perässä "(yleislasi)"). Molemmat muokattavissa viinilomakkeessa. Lasit ovat
    perheen dataa → taulussa `wine_glasses`, ei koodissa eikä tässä tiedostossa.
  - Reseptikuvat aina neliöitä, **viinikuvat pystykuvia 2:3** (käyttäjän toive 11/2026: koko pullo mahtuu kuvaan), kaikki
    värillisiä. Viinin sivulla kuva omassa muodossaan (enintään 300×450, vanhat neliökuvat neliöinä). Viinilistalla pikkukuva rivin
    vasemmassa laidassa (ilman kuvaa alkukirjain); reseptilistalla kuva rivin oikeassa reunassa, ilman kuvaa ei kuvapaikkaa (ks. Reseptirivi).
    **Viikkosuunnitelmassa ruokarivillä aina pääraaka-aineen kuvake laatalla** (käyttäjän päätös 22.11.2026; 26.11.2026 alkaen
    viivakuvake neutraalilla laatalla, ennen emoji värillisellä taustalla), myös jos reseptillä on kuva; omilla merkinnöillä alkukirjain. Puhelimessa kuva sivun lopussa (ennen nappeja), iPadilla/isolla näytöllä ylhäällä; reseptisivulla iPad
    vaakatasossa pienenä (210 px) otsikon oikealla puolella.
    (Tyylittelyä kokeiltiin: piirros-, akvarelli- ja mustavalkotyylit hylättiin, värikuva valittiin.)
  - **Yläpalkki** (käyttäjän toive 11/2026): adminilla yläpalkissa vain ⚙️ (Hallinta, 44 px), **Kirjaudu ulos on Hallinta-sivun
    ylärivillä**. Muilla jäsenillä (ei Hallinta-sivua) Kirjaudu ulos yläpalkissa. Palkki yhden rivin korkuinen, yläpuolella 10 px väli
    (käyttäjän toive 11/2026: iOS 26 Safarin yläreunan sumennus osui otsikkoon; sumennuksen korkeutta sivu ei voi säätää).
    **Alasivuilla takaisin-linkki yläpalkissa** (käyttäjän hyväksymä 22.11.2026): vasemmalla näkymän oma "← …"-linkki, oikealla pieni
    pata-logo (etusivulle) ja ⚙️. Etusivulla iso otsikko kuten ennen. Hallinta-sivu ennallaan (oma ylärivi).
  - **Reseptisivu iPadilla vaakatasossa** (11/2026) **ja pystyasennossa** (7.12.2026, ≥ 760 px; sivu silloin koko näytön levyinen):
    ainekset vasemmalla ja ohje + muistiinpanot oikealla rinnakkain; ainekset pysyvät näkyvissä, kun ohjetta vieritetään. Kuva pystyasennossa
    ylhäällä kuten ennen. Puhelimessa allekkain.
  - **Kuva ruoasta kokkauksen lopuksi** (7.12.2026; 2.12. vain 2/96 reseptillä kuva): kun kokkaustila lopetetaan reseptissä, jossa ei ole
    kuvaa, muokkaajalle laatikko "Otatko kuvan valmiista ruoasta?" (Ota kuva / Ei nyt). Kuva rajataan keskeltä neliöksi ja tallennetaan
    suoraan reseptiin (rajausta voi muuttaa Muokkaa-sivulla). Ei kysytä, jos kuva on jo.
  - **Muistiinpanot ja lähde** (7.12.2026): reseptin muistiinpanoissa "- "-alkuiset rivit luettelona ja tyhjä rivi uutena kappaleena;
    linkit (lähde ja muistiinpanot) lyhyinä "yhteishyva.fi ↗" (koko osoite title-tekstinä).
  - **🗓️ Viikkoon reseptisivulta** (käyttäjän hyväksymä 22.11.2026): kokkausnapin vieressä (muokkaajalle, kun viikkosuunnitelma
    näkyy; kokkaustilassa sen tilalla ⏱ Ajastin). Avaa valinnan: päivä (tänään + 13 pv, "Tänään"/"Huomenna"/"ke 25.11.") ja ateria + tieto, onko ateria vapaa. Oletus =
    ensimmäinen vapaa päivällinen (klo 18 jälkeen huomisesta alkaen). "Jatka ›" → Riittää-sivu; tallennus ja Peruuta palaavat
    reseptille, ilmoitus "Lisätty viikkoon: Su 29.11. lounas".
  - **Kokkaustila ja ajastin** (käyttäjän päätökset 25.11.2026): kokkaustilassa **annosmäärä on lukittu** (−/+ himmeinä, Palauta
    piilossa) ja **Viikkoon-napin tilalla on ⏱ Ajastin**. Ohjeen ajat ("6–8 minuuttia", "30 min", "kaksi tuntia") näkyvät kokkaustilassa
    ⏱-nappeina: napautus käynnistää ajastimen nimellä "Resepti · vaihe 2 (6–8 min)". **Väliajassa ajastin soi lyhyemmän ajan jälkeen**
    ja soidessa on nappi "+2 min" (= väliajan loppu, kerran), muuten "+1 min". Yli 4 h aikoihin ei ajastinta. ⏱ Ajastin -paneeli
    (ulkoasu uusittu 25.11.2026, käyttäjän toive): ylhäällä nimi (valinnainen, koskee myös pikavalintoja) ja ✕, pikavalinnat
    1/3/5/10/15/20/30/45/60 min isoina ruutuina (käynnistyvät heti; puhelimessa 5 + 4, iPadilla yhdellä rivillä), **oma aika
    −5 / −1 / +1 / +5 -säätimellä** (1–240 min, muistetaan laitteella, oletus 10) ja "▶ Käynnistä 10 min". Aikaa voi myös kirjoittaa:
    kenttä avaa numeronäppäimistön (iPadilla aiemmin aukesi kirjainnäppäimistö; nyt vain kokonaiset minuutit). Useita ajastimia yhtä aikaa.
    **Sijainti:** iPadilla (≥ 760 px) reseptisivulla **kelluvana (kiinteänä) oikeassa yläkulmassa** yläpalkin alla, pysyy näkyvissä
    vieritettäessä (käyttäjän päätös 2.12.2026, palautettu; 25.11.–2.12. se oli osa sivua ja liikkui sivun mukana); reseptin yläosa (otsikko,
    kuvaus, napit) väistää, alempana kortti voi peittää tekstin oikean reunan; monta ajastinta vierii omassa laatikossaan. Muilla sivuilla
    kiinteänä oikeassa alakulmassa; puhelimessa alareunassa koko leveydeltä. Ajastimet näkyvät kaikilla sivuilla
    ja säilyvät sivun päivityksessä (laitekohtaisia). Kortissa jäljellä oleva aika, nimi, ±, tauko/jatka ja ✕; nimen napautus avaa reseptin.
    **Tauko- ja jatka-merkit piirrettyinä** (käyttäjän toive 26.11.2026: samaa tyyliä kuin ± ja ✕; ⏸ ja ▶ näkyivät iOS:ssä emojeina),
    myös tauolla olevan ajan perässä ja Käynnistä-napissa.
    **Poisto varmistetaan** (käyttäjän toive 26.11.2026: ✕:n sipaisu poisti liian helposti): ✕ laajenee punaiseksi "Lopeta"-napiksi,
    ja vasta sen napautus poistaa ajastimen; palaa ✕:ksi 4 s:n kuluttua tai kun muuta nappia napautetaan. Soivan ajastimen ✓
    (kuittaus) toimii yhdellä napautuksella.
    **Ajan säätö vauhdissa** (käyttäjän toive 25.11.2026, ei vahingossa): ± avaa kortin alle rivin −5 / −1 min / +1 / +5 ja ✓; rivi
    sulkeutuu ✓:stä tai 8 s viimeisen napautuksen jälkeen. Toimii käynnissä ja tauolla (ei soidessa); vähennys ei vie alle 1 s:n
    (liian iso miinusnappi himmeänä).
    Valmis: kortti oranssiksi ja vilkkuu, äänimerkki 2,5 s välein kunnes ✓ (kuittaa) tai lisäaika; myöhemmin "Valmis 3 min sitten".
    **Ääni kuuluu myös äänettömässä tilassa** (käyttäjän toive 29.11.2026, iPad ei soittanut): soidessa ääni toistetaan kuten media
    (mediaäänenvoimakkuudella, iOS/iPadOS 17+); sivuvaikutus: soiva ajastin keskeyttää muun äänen, esim. musiikin. Käynnissä ja tauolla
    oleva ajastin ei keskeytä mitään. Ääni toimi ensin vain kerran (29.11.2026): taustalla käynnin jälkeen ääni avataan uudelleen
    seuraavasta napautuksesta (uusi äänikanava), ks. tekninen osio. Käyttäjä vahvisti 29.11.2026 äänen toimivan.
    **Äänenvoimakkuus nollassa → ei ääntä** (käyttäjä pitää sivunäppäimillä äänen yleensä nollassa): sivu ei voi nostaa eikä edes
    tunnistaa iPadin äänenvoimakkuutta. Siksi (käyttäjän valinnat 29.11.2026): **käynnistysääni** = lyhyt nouseva kaksoispiippaus
    ajastinta käynnistettäessä (sama äänitila kuin hälytyksellä: jos sitä ei kuule, ei kuule hälytystäkään → nosta ääntä) ja
    **visuaalinen hälytys** = soidessa koko näytön ikkuna, joka vilkkuu oranssin ja tummanpunaisen välillä (1,2 s jakso): ravisteleva
    ajastinkuvake, iso "Valmis!" (useita: "2 ajastinta valmiina"), ajastimen nimi, "Aika on kulunut" / "Valmis 3 min sitten" ja isot
    napit ✓ Kuittaa ja +N min sekä "Piilota (ajastin soi edelleen)" (vain tämä soitto; lisäajan jälkeen ikkuna tulee taas).
    Hylätyt 29.11.2026: muistutusteksti paneelissa ja Kello-sovelluksen ajastin Pikakomennon kautta (sovellusvaihto joka kerta,
    keittokirja ei näe Kellon ajastinta; käyttäjä voi käyttää Siriä "ajastin 10 minuuttia").
    **Rajoitus:** soi vain, kun keittokirja on auki näytöllä (käynnissä oleva ajastin pitää näytön päällä kuten kokkaustila); ennen
    iOS 17:ää äänetön tila mykistää äänen.
  - **Lomakkeissa Tallenna-palkki alareunassa** (22.11.2026): resepti- ja viinilomakkeen Tallenna + Peruuta pysyvät näytön
    alareunassa (`position: sticky`). Pitkät tekstikentät kasvavat tekstin mittaisiksi. Lomakkeen virheviesti myös ilmoituksena.
  - **Ohjetekstit näkyvät 5 kertaa** (22.11.2026): raahausohjeet (viikko, kellarikartta) ja ostoslistan kolme ohjetta; kerta =
    sovelluksen avaus (ei jokainen näkymän avaus). ✕ piilottaa heti, näkymän alareunan "ⓘ Näytä ohjeet" tuo ne takaisin
    (**ei otsikkorivillä**: käyttäjän palaute 22.11.2026, ⓘ sotki Ostoslista-napin paikan). Laitekohtainen (`localStorage`).
  - **iPadilla listat sarakkeisiin** (22.11.2026): reseptilistat, viinit, menut ja ruoan lisäyksen lista ≥ 760 px kahdessa,
    vaakatasossa ≥ 1100 px kolmessa sarakkeessa (järjestäessä ja menuittain yksi sarake).
  - **Ohjeen vaiheet isoilla numeroilla** (käyttäjä valitsi vaihtoehdon B "iso numero" 11/2026; hylätyt: A täytetty pallo,
    C rengas): iso Georgia-numero korostusvärillä ilman palloa, kokkaustilassa tehdyn vaiheen numeron tilalla ✓.
  - **Ainesten väliotsikot otsikkoina** (11/2026): "Kastike:" näytetään lihavoituna Georgia-otsikkona ilman luettelomerkkiä ja
    ilman kaksoispistettä.
  - **Uusi = reseptiä ei ole vielä kokeiltu** (käyttäjän päätös 29.11.2026; nimi "Uusi" käyttäjän valinta, hylätyt "Kokeilematta" ja
    "Ei vielä kokeiltu"): vihreä pilleri (taimi-kuvake + "Uusi") reseptirivin kuvakkeiden perässä, valintasivuilla ruutu "Uusi" Top-listan
    jälkeen (vauvan ruoissa päärajaus), reseptisivulla otsikon alla "Uusi – ei vielä kokeiltu" + muokkaajalle "✓ Merkitse kokeilluksi".
    Kun kokkaustila lopetetaan Uusi-reseptissä, kysytään "Teittekö tämän ensimmäistä kertaa?" (✓ Merkitse kokeilluksi / Ei vielä).
    Lomakkeessa ruutu "Uusi (ei vielä kokeiltu)", **uudella reseptillä oletuksena päällä**. Viikkosuunnitelma ei poista merkintää
    automaattisesti. **Ruokaehdotukset: Uusi-reseptejä voi tarjota, mutta niitä ei painoteta** (ei lisä- eikä miinuskerrointa).
    Vanhoille resepteille merkintää ei lisätty takautuvasti (käyttäjän päätös 29.11.2026). Reseptilistan lisäysnappi "+ Uusi" → "+ Lisää",
    ettei se sekoitu Uusi-merkintään (viinikellarin "+ Uusi" ennallaan).
  - **Vauvan ruoissa poikkeamat näkyvät suoraan aineksissa ja vaiheissa** (käyttäjän vaatimus 29.11.2026): vauvan ruoista avattuna
    ainesrivin alla sininen merkki "Ei vauvalle" (rivi yliviivattuna) / "Vauvan annoksen jälkeen" / "Vauvalle: …" ja vaiheen alussa
    sininen laatikko "Vauvalle: …" siinä vaiheessa, jossa tehdään jotain toisin (esim. annos otetaan sivuun). Vauvalaatikko ylhäällä
    on lyhyt yhteenveto. Muualta avattuna resepti on ennallaan.
  - **Vaiheiden ainekset kokkaustilassa** (käyttäjän toive 1.12.2026, Clauden suositukset hyväksytty): kokkaustilassa jokaisen ohjeen
    vaiheen alla pillereinä siinä tarvittavat ainekset valitulla annosmäärällä (skaalatut luvut korostettuina) ja tarvittaessa osuus suluissa
    ("(puolet)", "(loput)", "(4 rkl)"). **Vain kokkaustilassa** (tavallinen näkymä ennallaan). **Rasti on yhteinen aineslistan kanssa:**
    pillerin napautus rastittaa aineksen myös aineslistassa ja päinvastoin (pilleri katkoviivalla, yliviivattuna ja ✓). Vauvan ruoista
    avattuna pillerissä vauvamerkintä ("ei vauvalle" yliviivattuna / "vauvan annoksen jälkeen"). Vaiheet, joissa ei tarvita aineksia,
    ilman pillereitä. Claude merkitsi jaon kaikille 87 ohjeelliselle reseptille 1.12.2026; vaihe ilman merkintää (uusi resepti tai muutettu
    vaihe) käyttää automaattista tunnistusta vaiheen sanoista. Muokattavissa reseptilomakkeessa "Ainekset vaiheittain".
    **Valmis vaihe merkitsee ainekset käytetyiksi myös aineslistassa** (käyttäjän toive 2.12.2026): kun vaiheen napauttaa tehdyksi, sen
    ainekset yliviivataan aineslistassa ja pillereissä. Usean vaiheen aines (esim. voi "puolet" / "loput") merkitään vasta, kun kaikki sen
    vaiheet on tehty. Vaiheen palautus tekemättömäksi poistaa sen merkitsemät; itse rastitetut ainekset säilyvät. Aineksen rasti ei merkitse vaihetta.
  - **Pakastin** (käyttäjän pyyntö 9.12.2026, vaiheet 1–2 Clauden ehdotuksesta: "erityisen tärkeää poronlihat ja pakastetut ruoat";
    toteutus ja ulkoasu Clauden valinnat, käyttäjä voi pyytää muutoksia). **Yksi pakastin, 7 laatikkoa päällekkäin** (laatikko 1 = ylin).
    **Jokainen paketti omana rivinään** (käyttäjän päätös 9.12.2026: poronlihat ovat eri kokoisissa paketeissa, joissa on tarkka paino ja
    viimeinen käyttöpäivä): laji (Poro, Ruoat = pakastetut ruoat, Liha, Kana, Kala, Marjat ja kasvikset, Leivät ja leivonnaiset, Muut), nimi,
    pakkauksia (yleensä 1; samanlaisia, esim. 4 × 1 l mustikoita, voi olla yhdellä rivillä), paino tai koko (g / kg → tallennetaan grammoina /
    annosta / l / kpl), laatikko, **viimeinen käyttöpäivä**, pakastuspäivä, muistiinpano (esim. "lahjaksi saatu, 10/2026"). **Saman lajin ja
    nimen paketit näytetään yhtenä korttina** (otsikossa "4 pakkausta · 2,1 kg · laatikot 2, 5", alla paketit painoineen, laatikkoineen ja
    päivineen pian vanhenevat ensin, jokaisella oma −1). **Tallenna ja seuraava** pitää lajin, nimen, laatikon, päivät ja muistiinpanon, joten
    sarjasta kirjoitetaan vain paino (ja päivä, jos eri); lomakkeen yläosassa "Lisätty tällä kertaa". Poronlihoille valmiit osat chippeinä
    (sisäfilee, ulkofilee, etuselkä, sisäpaisti, paisti, kaulakiekot, käristys, jauheliha, kylmäsavuporo, luut). Lihoilla ja kalalla pakastuspäivä
    on oletuksena tyhjä (päivä pakkauksesta); jos pakkauksessa ei ole päivää, viimeinen käyttöpäivä ehdotetaan = pakastuspäivä + suositeltu
    säilytysaika (Ruokavirasto/Martat: riista 8 kk, jauheliha 4, kana 9, kala 3, rasvainen kala 2, valmiit ruoat 4, marjat 8, leipä 3 kk; ruoilla
    ja muilla pakastuspäivä oletuksena tänään). Merkit **Käytä pian** (30 pv) ja **Yli käyttöpäivän**. Lista **Lajeittain** (oletus) tai
    **Laatikoittain** (tyhjät laatikot näkyvät), rajaukset lajeittain ja Käytä pian, haku; **−1** merkitsee paketin otetuksi (Kumoa);
    loppuneet nimet "Loppuneet"-listassa, napautus = uusi paketti samoilla tiedoilla. Reseptiin ja sulatukseen valitaan paketit painon mukaan
    (ks. Näkymät → Pakastin), ja tulevat ateriat jakavat paketit aikajärjestyksessä (sama paketti ei näy kahdelle aterialle). Reseptin sivulla
    "Aineksia pakastimessa" ("Poron jauheliha · tähän 520 g · laatikko 2 · pakastimessa yhteensä 2,1 kg") / "Valmiina pakastimessa" ja nappi **Pakastimeen** (pakastettu ruoka tästä reseptistä). **Viikkosuunnitelma:**
    ruoan lisäyssivulla **Pakastimesta**-chipit (pakastetut ruoat; napautus lisää aterian ja vähentää pakastimesta; tulevan aterian poisto
    palauttaa), päivän kortissa ja etusivun viikkokortissa **Ota sulamaan** seuraavan päivän aterioiden pakasteet (tänään myös tämän päivän)
    + **✓ Otettu** (vähentää pakastimesta ja kuittaa), ruokaehdotuksissa pakastimen aineiden reseptit hieman useammin (pian vanhenevat
    selvästi) ja kortissa "Pakastimesta: poron jauheliha". Ostoslistalla pakastimesta lisätyt ateriat eivät näy, tilastoissa oma rivi
    "Pakastimesta". Ruokakomero (vaihe 3) myöhemmin (backlog).
- **Reseptilähteet:**
  - Apple Muistiinpanot: vienti Pikakomennoilla (Etsi muistiinpanot → Yhdistä teksti, erotin `=====` → Tallenna tiedosto)
    ja tiedosto chattiin. iCloud-jakolinkkejä ei voi lukea.
    Alkuperäinen päivä: Pikakomento Etsi muistiinpanot (Mikä tahansa: Kansio on …) → Toista kullekin → Teksti
    "[Toistokohde: Nimi] | [Toistokohde: Luontipäivä]" → Yhdistä teksti (Toiston tulokset, uusi rivi) → Kopioi leikepöydälle.
    Lista "Nimi | 18.1.2023 klo 9.31" → `added_on` täsmäyttämällä nimet (pienet kirjaimet, sulut ja muut kuin kirjaimet/numerot pois).
    Muistiinpanojen kuvat eivät tule viennissä mukaan, eikä Claude voi ladata kuvia Storageen (ei avainta). Käyttäjä lisää ne
    itse: Muistiinpanoissa kuvaa pitkään → Kopioi → keittokirjassa Muokkaa → 📋 Liitä kuva (tai iPadilla raahaus).
  - Verkkosivut (esim. Yhteishyvä, HS): linkkejä ei yleensä voi lukea, joten pyydä käyttäjää liittämään teksti. Kokeile silti ensin
    WebFetchiä: **valio.fi toimii** (30.11.2026; työkalu antaa ainekset tarkasti ja vaiheet tiivistettyinä, ja annosmäärän voi tarkistaa
    WebSearchilla `allowed_domains: valio.fi`, sivun `recipeYield`). Kirjoita vaiheet omin sanoin, sisältö ennallaan; tuotemerkit
    yleisnimellä ja merkki sulkuihin ("6 dl maitoa (esim. Valio Kiehu)").
  - Claude Design -canvasit (menukortit ja viinilistat): ks. "Kuvitetun menun tuominen".

## Työn tila

Perheen dataa koskeva työn tila (mitä resepteistä, viineistä, menuista ja pakastimesta on tuotu, mitä puuttuu, avoimet
kysymykset) on claude.ai-projektin "Keittokirja" dokumentissa `claude/tyon-tila.md` (Projects-työkalu `project_read` /
`project_write`), ei tässä julkisessa tiedostossa (siirretty 11.12.2026). Lue se, kun käsittelet dataa, ja päivitä tila sinne.
Jos Projects-työkalua ei ole, kerro se käyttäjälle äläkä kirjoita tilaa tähän tiedostoon.

## Työnkulku uudessa keskustelussa

1. Liitä repo: `add_repo` (owner `tv62`, repo `keittokirja`, access `push`), kloonaa ja lue tämä tiedosto.
   Datatyössä lue myös projektin dokumentti `claude/tyon-tila.md` (Projects-työkalu).
2. Datamuutokset (reseptit, viinit, menut) tehdään suoraan Supabaseen MCP-työkaluilla (`execute_sql`).
   Niihin ei tarvita GitHubia.
3. Sivun muutokset: muokkaa `keittokirja.html`, testaa, commit + push `main`-haaraan.
   GitHub Pages julkaisee 1–3 minuutissa. Commitin tekijä: `tv62 <tv62@users.noreply.github.com>`.
4. Skeemamuutokset `apply_migration`-työkalulla, sen jälkeen `get_advisors` (security). Päivitä tämä tiedosto.

### Testaus ennen julkaisua

- `node --check` sivun `<script>`-lohkolle.
- Playwright (esiasennettu): korvaa supabase-js-skripti stubilla, joka palauttaa testidataa
  (`createClient` → `auth.onAuthStateChange`, `auth.getSession`, `from(t).select().order()/eq()/in()`,
  `insert/update/delete/upsert`, `.single()`, `rpc`; `my_hidden_sections` → taulukko, esim. `["viinit"]`). Aja 390×844-näkymässä ja katso kuvakaappaukset.
  Viikkosuunnitelman testeissä kiinteä päivä: `ctx.clock.set_fixed_time("2026-11-11T10:00:00")` (menneet päivät, "Tänään").
  Raahaus testataan hiirellä (pointer-tapahtumat): `mouse.down()`, odota 450 ms, `mouse.move(…, steps=10)`, `mouse.up()`;
  korkea näkymä (esim. 390×3000), jotta koko viikko mahtuu ilman vieritystä. Ehdotuksissa on sattumaa: aja tilastotestit useasti.
  Ostoslista: kiinteä päivä + suunnitelmassa tähteitä, oma merkintä ja resepti yli 7 päivän päässä; tulkinnan voi testata suoraan
  `page.evaluate(… shopParse(rivi) …)` (key, sort, lo/hi, unit, water, `shopTerm`). Kopiointi: `clipboard-read` -oikeus ja
  `navigator.clipboard.readText()`. Headless-Chromiumissa ei ole `navigator.share`ia, joten Jaa…-nappi on siellä piilossa.
  Jaetut rastit: kaksi selainkontekstia ("laitetta") ja stubin `from("shop_checks")` → `fetch("https://testi.local/__db")`, jonka
  Python-puolen `ctx.route` hoitaa yhteisellä sanakirjalla (select + `meal_plan.day`-suodatin, upsert `ignoreDuplicates`, delete in;
  virhelippu tallennusvirheen testiin). Kello `ctx.clock.install(…)` ja `page.clock.run_for(10500)` = 10 s päivitys.
- Reitityksen testaus: `page.go_back()` = takaisin-pyyhkäisy. Huom. `page.goto(sama_url + "#/…")` on vain
  #-osan vaihto (ei uudelleenlatausta). Oikeaan uudelleenlataukseen `goto("about:blank")` ensin tai `reload()`.
  Vahvistusikkunat (`confirm`) käsitellään `page.on("dialog", …)`.
- Viinikellarin testeissä tilallinen stub (insert/update/delete muuttavat muistissa olevaa dataa `window.__DB`; wine_bottles-paikan
  yksilöllisyys → virhe `23505`; `rpc("move_bottle")` vaihtaa paikat kuten tietokanta), jotta lisäys → avaus → historia voidaan
  testata peräkkäin. Stubin select palauttaa kopiot riveistä (muuten sivun omat muutokset menisivät suoraan `__DB`:hen).
  Kosketusraahaus (iPhone): konteksti `has_touch=True, is_mobile=True` ja CDP `Input.dispatchTouchEvent`
  (touchStart → odota 450 ms → touchMove-sarja → touchEnd); tarkista myös, ettei sivu vierinyt.
- iPadin vaakataso: näkymä 1180×820 (pystyssä 820×1180). Vaakatasoasettelu vaatii `orientation: landscape` ja ≥ 960 px.
  Stubin `auth.signOut` kannattaa kutsua tallennettua `onAuthStateChange`-callbackia (`"SIGNED_OUT", null`), jotta uloskirjautumisen voi testata.
- Headless-Chromium ei anna Wake Lockia, joten kokkaustila näyttää siinä "ei pysty pitämään näyttöä päällä".
- Tähteiden määrä: fixtuuriin alkuperäinen rivi + tähde ja varattu ateria väliin; `#/viikko/ruoka/<id>`, `click("[data-pimeals='3']")`,
  `input_value("[data-pislot='1']")`, `select_option("#piDay", …)`; tallennettu tila `__DB.meal_plan.filter(x => x.leftover_of === id)` ja
  rivin säilyminen `__LOG`ista (vain `update`). Kiinteä päivä (`when="2026-11-30T19:00:00"`). Raahauksen säännöt suoraan
  `page.evaluate`: `planMove({ type: "p", id }, "päivä|ateria")` → { ok, reason, follow } (4 aterian ruoka: raja 3 pv, muut 2 pv).
- Vaiheiden ainekset: fixtuuriin resepti, jolla `step_ings` (myös `q` ja vauvamerkintä) ja toinen ilman (automaattinen); kokkaustila
  `[data-act="cook"]`, pilleri `.sing[data-sing="<aineksen indeksi>"]` ↔ `li[data-ing]` (molempiin `.done`). Vaiheen rastia testatessa
  klikkaa vaiheen tekstiä (`click(position={"x": 90, "y": 16})`), ei keskeltä, koska keskellä voi olla pilleri. Automaattinen tunnistus
  suoraan `page.evaluate("autoStepIngs(r, vaihe)")`. Lomake: rivit `#f_silist [data-sii]`, `[data-siedit]` ja `[data-sij]`; tallennettu
  `step_ings` stubin `__DB`:stä; avattu lomake ei saa olla "muutettu" (`recipeFormState`).
- Syöntihistoria: stubin `rpc("recipe_meal_stats")` laskee `__DB.meal_plan`ista (day < p_today; last_day myös tähteistä, times ilman). Lisää
  fixtuuriin ikkunaa (`planFrom()`) vanhempi rivi ja tarkista, ettei se lataudu alussa mutta latautuu, kun viikko avataan (`#/viikko/<maanantai>`),
  eikä katoa `refreshPlan(true)`:ssa. Jaa: headlessissä ei `navigator.share`a → "Kopioi resepti" (`clipboard-read` + `readText()`); jakovalikon
  testiin init-skripti `navigator.share = async (d) => { window.__shared = d; }`. Sesonki: `page.evaluate` → `seasonOf(resepti, "2026-08-15")`.
  Tilastot: stubiin `lt()` ja `range(a, b)` (viipale suodatuksen jälkeen; laskuri `__rangeCalls`), sivutuksen testi 2 100 rivillä
  (`loadMealHistory()` → 3 hakua). Useimmin tehdyt: `select_option("#sortSel", "usein")`; unohtuneet suosikit `forgotten(r, päivä)` ja
  ehdotuskortti (`suggPick.set(…)` + `suggAsked.add(…)` + `renderPlan()`); Top-listaehdokkaat `#/reseptit/arkiruoka/top` (vain muokkaajalle).
- Viinikellari 2: juomaikkunan tila riippuu vuodesta, joten aja kiinteällä päivällä (`set_fixed_time`) ja testaa Juo pian / Ohittanut parhaan
  muuttamalla fixtuurin `drink_to`. Stubiin `wines`-riveille `drink_from`, `drink_to`, `food_tags`, `to_buy` ja pulloille `saved_for`, `recipe_id`;
  `update().in("id", …)` (ostoslista). Lauantain viiniehdotus tarvitsee suunnitelmaan lauantain päivällisen reseptin, jolle kellarissa on sopiva pullo.
  Kopioitu lista: `clipboard-read` ja `navigator.clipboard.readText()`.
- Ajastin: `page.clock.install(…)` + `page.clock.run_for(ms)` kuluttaa aikaa; piippaukset voi laskea korvaamalla `window.beep`
  (`page.evaluate("window.__beeps = 0; window.beep = () => __beeps++")`). Tulkinnan voi testata suoraan `timeChips(esc(teksti), 0)`.
  Ajastimet säilyvät `localStorage`n `kk_ajastimet`-avaimessa (uudelleenlataus = sama tila). Kello kulkee napautusten välissä:
  salli sekunnin heitto ("06:19" tai "06:20"). Poisto: `click([data-tdel])` → `.tdelarm`, `page.clock.run_for(600)` ja toinen klikkaus. Oma aika: `page.fill("#tMin", …)` laukaisee input-tapahtuman; napin klikkaus
  laukaisee ensin focusoutin (tyhjä kenttä palautuu `tsMin`:iin). iPadin "pysyy paikallaan vieritettäessä" -testissä lyhyt resepti ei vieri:
  aseta `document.body.style.minHeight` ennen `scrollTo` ja vertaa `#tdock`:n `getBoundingClientRect().top` ennen ja jälkeen. Monta ajastinta:
  `page.evaluate("startTimer({ sec, label, rid })")` silmukassa → `#tdock` `scrollHeight > clientHeight` ja alareuna näytöllä.
- Kumoa ja lisäyssivu (7.12.2026, `t_ux.py`): tilallinen stub (insert lisää id:n, delete nollaa `leftover_of`in ja poistaa `shop_checks`-rivit
  kuten tietokanta, insert samalla id:llä → `23505`). Ilmoituksen teksti `#toast`in `textContent` (sis. "Kumoa"), nappi `#toast .tundo`.
  Pikalisäys `#paList [data-qadd='<id>']` (Riittää-sivulle ei mennä), poisto `#pi .danger-zone button[data-with]` / `:not([data-with])`.
  Ehdotusten pysyvyys: `renderPlan(); renderPlan();` ei saa muuttaa `suggPick`iä. Kuva kokkauksen jälkeen: `[data-act=cook]` kahdesti →
  `set_input_files("#cookPhoto", jpg)`; stubin `storage.upload` tallentaa blob-URLin, `createSignedUrls` palauttaa sen; koot `createImageBitmap`.
- Valmisruoat (9.12.2026, `t_ready.py`): fixtuuriin recipes-rivi tagilla `valmisruoka` ja siihen linkitetty `meal_plan`-rivi; stubin recipes-delete
  nollaa `meal_plan.recipe_id`:n (FK). Stubin insert ei lisää puuttuvia sarakkeita: vapaan tekstin rivillä ei ole `recipe_id`-avainta (`get`).
  Lisäys `#paReady [data-rmadd]`, uusi `fill("#paOwn")` + `#paMain [data-pamain='kala']` + `#paOwnBtn`, muokkaus `#piRmName` / `#piMain`,
  poisto `[data-act='rmdel']` (`page.on("dialog", accept)`). Tilastojen lähdetaulukko `.stsrc tr` (kiinteä päivä, odotetut osuudet).
- Pakastin (9.12.2026): stubiin taulu `freezer_items` (insert, update, delete: `meal_plan.freezer_id` → null kuten FK) ja `rpc("freezer_take")`
  (count − p_n rajattuna 0–999, p_plan + p_mark muuttaa `meal_plan.thawed`). Kiinteä päivä (esim. ke 2026-12-09 klo 10) ja suunnitelmaan seuraavalle
  päivälle poro-resepti → `#wkToday .thaw` ja `#days .thaw` (`[data-thaw^='<rivin id>']`). Lista `[data-fztake]`, `[data-fzk]`, `[data-fzmode]`,
  `[data-fzout]`; lomake `[data-fzcut]`, `#fz_qty`, `#fz_unit`, `[data-fzd]`, `[data-fzc]`, `#fzNextBtn` / `#fzSaveBtn`; lisäyssivu `[data-fzadd]`.
  Osumat suoraan `page.evaluate`: `fzMatches({ id, ingredients: [rivi], tags: [] }, f).map((m) => fzPickTxt(m.picks))` ("610 g + 450 g"), `fzShort(m)`,
  `fzKeep(laji, nimi)`, `addMonths`. Pakkauskohtaiset testit (`t7.py`): fixtuuriin saman nimen paketteja eri painoilla ja päivillä (yksi pian
  vanheneva) → `.fzg .fzpk`, `[data-fzrefill]` (Loppuneet), `#fzBatch`, kg-yksikkö (`select_option("#fz_unit", "kg")`), viikon `#days .thaw`
  ennen ja jälkeen kuittauksen (paketit jaetaan aterioille). Päivä `fill("#fz_useby", …)` + `dispatch_event("change")`. Siirtymät testissä `go(hash, { force: true })`
  (sama dokumentti; `page.goto(#…)` laukaisee popstaten ja tallentamattoman lomakkeen kysymyksen).
- Ohjeen määrät (10.12.2026, `t8.py`): lista oikeita ohjerivejä → `scaleStep(t, 2)` ja `scaleStep(t, 0.5)` (merkitse muutetut), reseptisivulla
  `[data-act='more']` → `ol.steps b.sc`, `.scalenote`, kokkaustilassa `ol.steps .tmr` + `b.sc` samassa vaiheessa, `recipeText(r)`.
- Valmis vaihe → ainekset: klikkaa vaiheen tekstiä (`position={"x": 90, "y": 16}`) ja lue `#detail li[data-ing].done` / `.sing.done`; tarkista
  usean vaiheen aines (merkitään vasta viimeisestä), palautus ja käsin rastitetun säilyminen (`t11.py`).
- Kuvakkeet: ne ovat `<svg class="ic">`-elementtejä, joten `textContent` ei sisällä kuvaketta (esim. ajastinnappi " 6–8 minuuttia" →
  `trim()`); tarkista kuvake `querySelector('… svg.ic')`. Emojien puuttumisen voi tarkistaa `/\p{Extended_Pictographic}/u`.
  Kuvakkeita piirtäessä kontaktiarkki: renderöi kaikki `ICONS` isona ja 17 px:n kokoisena vaalealla ja tummalla taustalla.
- Kuvat: stubiin `storage.from(b).upload/createSignedUrls/remove` (upload → `URL.createObjectURL(blob)`).
  Viinien testikuviksi sopivat käyttäjän pullokuvat (stubin `createSignedUrls` → `https://testi.local/img/<tiedosto>`).
  Kuvan valinta `page.set_input_files("#f_file" / "#w_file", polku)`, tila `recipePic.state` / `winePic.state`. Ennen rajauksen raahausta `scroll_into_view_if_needed()`,
  muuten hiiri osuu näkymän ulkopuolelle. Kuvien koon voi tarkistaa `createImageBitmap`-funktiolla.
  Leikepöytä: tarjoa sivu `https://testi.local/…`-osoitteesta (`ctx.route` + `fulfill`, turvallinen konteksti) ja
  `ctx.grant_permissions(["clipboard-read","clipboard-write"], origin=…)`; kuva leikepöydälle `navigator.clipboard.write([new ClipboardItem(…)])`.
  Raahaus/⌘V: `new DataTransfer()` + `items.add(new File(…))` ja `DragEvent("dragenter"/"dragover"/"drop")` / `ClipboardEvent("paste")`.
- Google Fonts ei lataudu testiympäristössä (verkkoesto); ne virheet voi ohittaa.

## Sovelluksen rakenne (keittokirja.html)

Näkymät ovat `<section>`-elementtejä, joita `show(view)` vaihtaa (lista `VIEWS`):
`loadView`, `authView`, `homeView`, `listView`, `detailView`, `editView`, `adminView`, `menusView`, `menuView`,
`winesView`, `wineView`, `wineEditView`, `cellarView`, `winePickView`, `bottleView`, `tastingView`,
`planView`, `planAddView`, `planPickView`, `planItemView`, `shopView`, `statsView`, `freezerView`, `freezerEditView`.
Lisää uusi näkymä `VIEWS`-listaan ja reititykseen.

### Osoitteet ja takaisin-ele (reititys)

Jokaisella näkymällä on oma `#/`-osoite, joten iPhonen pyyhkäisy taaksepäin, sivun päivitys ja linkin jakaminen toimivat.

| Osoite | Näkymä |
|---|---|
| `#/` | etusivu |
| `#/reseptit`, `#/reseptit/vauvanruoat` | reseptilista |
| `#/reseptit/arkiruoka`, `#/reseptit/arkiruoka/<ryhmä>`, `#/reseptit/arkiruoka/kaikki` | arkiruoan valintasivu, ryhmän lista |
| `#/reseptit/viikonloppuherkut`, `…/viikonloppuherkut/<ryhmä>` (esim. `illallinen`), `…/kaikki` | viikonloppuherkkujen valintasivu, ryhmän lista (Menut-ruutu → `#/menut`) |
| `#/reseptit/grilli` | grilli (lista ilman valintasivua) |
| `#/resepti/<id>`, `#/resepti/<id>/muokkaa` | resepti, muokkaus |
| `#/resepti/<id>/vauva` | resepti vauvan ruoista avattuna (näyttää `baby_notes`) |
| `#/resepti/<id>/ehdotus/<päivä>/<ateria>` | resepti viikkosuunnitelman ehdotuksesta (ehdotuspalkki; vain muokkaajalle ja vain jos ehdotus on vielä muistissa) |
| `#/uusi-resepti`, `#/uusi-resepti/<kategoria>` | uusi resepti |
| `#/menut`, `#/menut/<nimi, encodeURIComponent>` | menut (takaisin `menusHome()` = viikonloppuherkut tai etusivu), yksi menu |
| `#/viinit`, `#/viinit/<id>`, `#/viinit/<id>/muokkaa`, `#/uusi-viini` | viinikellari, viini, viinilomake |
| `#/viinit/kaappi`, `#/viinit/kaappi/<viini>` | kaappikartta (viinin pullot korostettuina) |
| `#/viinit/kaappi/paikka/<hylly>-<paikka>` | tyhjä paikka → valitse viini (vain muokkaaja) |
| `#/viinit/<id>/pullot/uusi[/<hylly>-<paikka>]`, `#/viinit/<id>/pullo/<pullo>` | pulloja kellariin, pullon muokkaus (vain muokkaaja) |
| `#/viinit/<id>/avaa/<pullo>`, `#/viinit/<id>/juotu/<pullo>`, `#/viinit/<id>/juotu/uusi` | avaa pullo, juontikerran muokkaus / lisäys (vain muokkaaja) |
| `#/hallinta` | käyttäjien hallinta (vain admin) |
| `#/viikko`, `#/viikko/<maanantai YYYY-MM-DD>` | viikkosuunnitelma (tämä viikko / muu viikko) |
| `#/viikko/lisaa/<päivä>/<lounas\|paivallinen>` | ruoan lisäys (vain muokkaaja) |
| `#/viikko/lisaa/<päivä>/<ateria>/<reseptin id>` | riittää 1–4 ateriaan, annokset (vain muokkaaja) |
| `#/viikko/ruoka/<id>` | suunnitellun ruoan muokkaus: siirto, annokset, poisto (vain muokkaaja) |
| `#/viikko/ostoslista`, `#/viikko/ostoslista/<alkupäivä>` | ostoslista tästä päivästä / tulevan viikon maanantaista (mennyt päivä → tänään) |
| `#/viikko/tilastot` | syöntitilastot (viikkosuunnitelman alaosan napista) |
| `#/pakastin` | pakastin (lajeittain / laatikoittain) |
| `#/pakastin/uusi`, `#/pakastin/uusi/<laji>`, `#/pakastin/uusi/resepti/<reseptin tai valmisruoan id>` | pakasteen lisäys (vain muokkaaja; reseptiltä pakastettu ruoka) |
| `#/pakastin/<id>` | pakasteen muokkaus ja poisto (vain muokkaaja) |

- **`show(view)`** asettaa myös `body.v-detail` (resepti), `body.v-wide` (listView, winesView, planAddView, menusView, freezerView: `.list.cols`
  sarakkeisiin ≥ 760 px) ja `body.v-plan` (`.days` sarakkeisiin), kutsuu `applyHints(view)` ja `syncHeaderBack()`.
- **Yläpalkin takaisin-linkki** `syncHeaderBack()` (myös `route()`:n lopussa): näkymän ensimmäinen näkyvä suora lapsi
  `button.link`, jonka teksti alkaa "←", saa luokan `.inhdr` (piiloon) ja sen teksti näkyy `#hBack`-napissa (napautus = alkuperäisen
  `click()`), `body.sub` → `h1 .ttl` piiloon ja logo pieneksi oikealle. Ei lähdettä (etusivu, Hallinta, kirjautuminen) → iso otsikko.
- **Siirtymät aina `go(hash)`-funktiolla** (pushState + `route()`), ei `show()`:lla suoraan. `go(hash, {replace:true})`
  korvaa nykyisen historiarivin (esim. uusi resepti tallennettu → lomake korvataan reseptillä).
- **Takaisin-napit `back(fallback)`:** `history.back()`, jos sovelluksen sisällä on edellinen sivu (`history.state.d > 0`),
  muuten mennään `fallback`-osoitteeseen (suora linkki). Poiston jälkeen `leaveDeleted()` = `history.go(-2)`.
- `route()` lukee osoitteen ja kutsuu `renderRoute()`:a. Tuntematon tai poistettu kohde → etusivu.
  Osoitteet, jotka eivät ala `#/` (esim. Supabasen `#access_token=…`), tulkitaan etusivuksi.
- Vierityskohta tallennetaan `history.state.y`:hyn ja palautetaan takaisin tultaessa.
- Listan rajaukset (kategoria, päärajaus, tagi, haku) säilyvät, kun reseptistä palataan. Ne nollataan,
  kun lista avataan etusivun kortista (`resetListFilters()`). Sama viineissä (`wineType`, `wq`).
- Data (reseptit, menut, viinit, pullot `bottleQuery()`, admin-tieto, viikkosuunnitelma `loadPlan()`) ladataan kerralla `loadAll()`-funktiossa ennen
  ensimmäistä `route()`-kutsua. **Viikkosuunnitelmasta ladataan vain ikkuna** (30.11.2026): `planFrom()` = kuluvan viikon maanantai −
  `PLAN_PAST_WEEKS` (8) viikkoa → `meal_plan` ja `meal_plan_notes` `gte("day", from)`; ikkunaa vanhemmat rivit säilyvät `planItems`issa
  sellaisinaan. Vanhempi viikko haetaan `loadPlanWeek(mon)`-funktiolla aina, kun se avataan (`openPlan`). Koko historian reseptikohtaiset
  tiedot `mealStats` (Map reseptin id → { last, times }) RPC:llä `recipe_meal_stats(p_today)` samassa `loadPlan()`issa. (Ilman ikkunaa
  PostgRESTin 1000 rivin raja olisi katkaissut suunnitelman parin vuoden päästä.) Viikkosuunnitelma haetaan lisäksi uudelleen (`refreshPlan()`), kun etusivu tai viikko avataan
  (enintään 15 s välein) ja kun sovellus palaa näkyviin, jotta muiden muutokset näkyvät.
- Viikkosuunnitelman sisäiset siirtymät: viikon vaihto `‹ ›` korvaa historiarivin (takaisin-ele → etusivu). Reseptin tallennus
  riittää-sivulta ja sen Peruuta palaavat `leaveDeleted()`-funktiolla kaksi askelta (ohi lisäyssivun) viikkoon.

### Näkymät

- **Kasvit-linkki** (13.12.2026, käyttäjän toive: helppo poistaa): lohko `// ===== KASVIT-LINKKI … loppuu =====` `$("newHomeBtn").onclick`in
  jälkeen luo etusivun viimeiseksi leveän kortin `#plantCard` (oma `<style>` `.plsoon`-pisteelle), laskee RPC:llä `plant_status` kasvien
  määrän ja "● Kastele tänään: …" (`#cnt_plants`, `#soon_plants`, enintään 30 s välein) ja käärii `renderHome`n. Napautus → `kasvit.html`.
  Piilossa, jos osio `kasvit` on piilotettu. Pois päältä `PLANT_LINK = false`, kokonaan pois poistamalla lohko (muualle ei tarvitse koskea).
- **Etusivu:** hakukenttä (`#hq`) ja kortit Arkiruoka, Viikonloppuherkut, Grilli, Vauvan ruoat (`data-cat`), Viinikellari, Menut ja Pakastin
  (`data-nav="freezer"`, `renderFreezerCard()`: `#cnt_freezer`, `#soon_freezer` `.dsoon.fzsoon`, piste keltainen, `.old` = punainen; haku löytää myös
  pakasteet, `fzSearchItem` `data-fzgo`) (`data-nav`; Viinikellarin laskuri "N pulloa kellarissa", ilman pulloja "N viiniä", alla `#soon_wines` (`.s.dsoon`) "● Juo pian: N pulloa",
  kun `soonBottles()` ei ole tyhjä; Menut-kortti vain, jos viikonloppuherkut on piilotettu, `applyHidden()`). Kategoriakortin laskuri sisältää ristiinmerkityt.
  Haku etsii resepteistä (nimi, kuvaus, kaikkien kategoriatagien nimet, ainekset, tagit, menu), menuista ja viineistä. Haun aikana kortit
  piilotetaan ja tulokset näytetään ryhmiteltynä. Haku säilyy, kun tuloksesta palataan. Otsikko (pata-logo + "Keittokirja")
  vie etusivulle ja tyhjentää haun. `data-home`-elementti = takaisin etusivulle.
- **Haku kaikkialla:** `words()` + `matches()`: jokaisen hakusanan pitää löytyä (esim. "kana pasta").
- **Kategoriat** `CATS`-vakiossa: arkiruoka, viikonloppuherkut, grilli, vauvanruoat. **Järjestys ratkaisee pääkategorian** (`catOf`):
  ristiinmerkitty grilli tai vauvanruoat ei voita arki- tai viikonloppukategoriaa. Uusi kategoria: `CATS` + `CAT_ICON` + `PRIMARY` (tai
  `GRID`) + etusivun kortti (`data-cat`, laskuri `cnt_<kategoria>`) + `<option>` lomakkeen `#f_category`-valintaan + osio (`SECTIONS`,
  tietokannan check-rajoite, `my_visible_cats()` ja reseptien RLS-säännön kategorialista). Reititys, lista, haku ja lomake toimivat
  sen jälkeen automaattisesti.
- **Valintasivu (`GRID`):** `GRID[kategoria] = { all, groups: [[avain, kuvake, otsikko, tagit, linkki?]] }` (arkiruoka ja viikonloppuherkut).
  **Aina näkyvät** `ALWAYS` = top, uusi (ruutu myös 0 reseptillä; tyhjässä ryhmässä listan teksti `EMPTY_MSG[avain]` ilman hakua ja
  tagia, muuten "Ei osumia."). **Linkkiruutu** (5. alkio = osoite, nyt vain Menut → `#/menut`, viimeisenä): ruudussa menujen määrä ("1 menu", `data-link`), ei näy ryhmälistan
  chip-rivillä eikä `gridGroup`issa (vanha osoite `…/viikonloppuherkut/menut` → etusivu); ruoan lisäyksessä se on rajaus `@menu`.
  Ryhmään kuuluu resepti, jolla on mikä tahansa ryhmän tageista (`hasTag(r, t)`; erikoistagi `"@menu"` = reseptillä on menu,
  ryhmä näytetään menuittain ryhmiteltynä `menuMode`, ja `groupOff(g)` piilottaa sen, jos menut on piilotettu).
  `gridGroup(cat, k)` ei palauta piilotettua ryhmää, joten sen osoite ohjautuu etusivulle. Ryhmä tulee osoitteesta:
  `openCategory(cat, group)` asettaa `activePrimary = group`. `renderList()`: `gridMode` = GRID-kategoria ilman ryhmää,
  hakua ja tagia → `#subGrid` näkyy, chipit ja lista piiloon. Haku valintasivulla näyttää suoraan listan.
  Ruutu → `go(.../<ryhmä>)` (uusi historiarivi), chip → `go(..., {replace:true})`, joten takaisin-ele vie aina valintasivulle.
  `#toGrid` ("← Arkiruoka") = `back(#/reseptit/<kategoria>)`; `#listHome` piilossa ryhmälistassa. Ryhmästä valintasivulle
  palatessa haku ja tagi nollataan; reseptistä palatessa ne säilyvät. Chip-rivi `.chips.scroll`, valittu keskitetään.
- **Reseptilista:** päärajaukset `PRIMARY`-vakiossa kategorioittain (grilli ja vauvan ruoat; GRID-kategorioissa ryhmät): rivi
  `[avain, otsikko, tagit?]` (ilman tageja = `[avain]`, mikä tahansa riittää), `primOf(cat)` → `[avain, kuvake, otsikko, tagit]` (sama muoto
  kuin GRID-ryhmissä; käytössä listassa, ruoan lisäyksessä ja lomakkeen tagijärjestyksessä). Listalla tyhjät rajaukset piilotetaan
  (paitsi valittu ja `ALWAYS` = top, uusi), ja yli 4 rajauksen rivi on pyyhkäistävä (`.scroll`, valittu keskitetään `centerChip()`, myös `show()`:n jälkeen,
  koska piilossa olevaa riviä ei voi vierittää). Pikatagit piilossa "🏷 Tagit" -napin takana. "Menut"-ryhmä (`@menu`) ryhmittelee menuittain, järjestys `COURSE_ORDER` = alkuruoka → illallinen → makeat.
  **Top-listaehdokkaat** `renderTopCand(base, on)` `renderList`in lopussa (`on` = ryhmä/rajaus `top` ilman hakua ja tagia, ei järjestystilaa;
  lisäksi `canEdit` ja viikko näkyvissä) → `#topCand` (`.topcand`, listan alla): `topCandidates(base)` = ei `top`-tagia, `mealStats.times` ≥
  `TOP_CAND_MIN` (3), viimeksi vuoden sisällä, järjestys `SORTS.usein`, max 10. Rivi `.item.card.tcrow` = `.tcopen` (`data-id` → resepti)
  + `.tcadd` (`data-topadd` → `recipes.update({ tags: [..., "top"] })`, ilmoitus, `renderList()`); oma `#topCand`-klikkauskäsittelijä.
- **Järjestys** (`#sortBar`, piilossa valintasivulla ja Menut-ryhmittelyssä): `sortMode` (`SORTS`: oma = `sort_order`, az,
  uusin/vanhin = `added_on` (null loppuun, sitten `created_at`), nopein = `prep_minutes`, usein = `mealStats`-kerrat ja sitten viimeksi
  syöty (vaihtoehto `<option data-needplan>` molemmissa valikoissa, `#sortSel` ja `#paSort`; `applyHidden()` piilottaa sen ja palauttaa
  `sortMode`n oletukseen, jos viikko on piilotettu), tasatilanteessa nimi), oletus `uusin`,
  muistetaan laitteella `localStorage`-avaimella `kk_jarjestys` (vanha `kk_sort` poistetaan, ettei aiempi "oma" peitä oletusta). Apurit `fiDate(iso)` ja `todayIso()`.
  "↕ Järjestä" (`#orderBtn`, vain muokkaajalle ja vain omassa järjestyksessä) → `ordering`: rivit `<div class="item sorting">`
  + ≡-kahva (`.grip`, `touch-action:none`), napautus ei avaa reseptiä. Raahaus pointer-tapahtumilla (sormi ja hiiri),
  automaattivieritys reunoilla. `saveOrder(ids)`: näkyvät reseptit jakavat keskenään nykyiset `sort_order`-numeronsa uudessa
  järjestyksessä (muiden listojen suhteellinen järjestys säilyy) → RPC `set_recipe_order(p_ids, p_pos)`; virheessä palautus.
- **Reseptirivi** (`recipeItem`, 22.11.2026): `.item.card` (kuvallisella lisäksi `.picr`), `.body` = nimi `.t` + metarivi `.m`, oikealla
  `.side` vain jos menumerkki tai kuva: menumerkki ja `<img class="thumb rthumb">` (56 px, `imgUrl(r, true)`). Ei alkukuvaa, ei päivää.
  Metarivillä aika · tagit + Top-tähti (`ico("top")`, oma `.ticons`-span) + Uusi-pilleri `newPill()` (`.newtag`) viimeisenä
  kuvakkeina `tagIcons(r)`: järjestys `TAG_ICON`-vakion mukaan (pääaines → ruokalaji → tapa), sama kuvake yhdistetään
  (esim. peruna-kuvake = peruna + lisuke), nimi `aria-label`/`title`-attribuutissa, kuvakkeeton tagi tekstinä perässä.
  `tagLabel(t)` = HTML: kuvake + escapettu nimi (Tagit-chipit, lomake, reseptisivu; älä escapeta uudelleen). Päärajaus-chipit
  (`#primaryChips`): pelkkä kuvake, luokka `.chip.ico` (52×44 px), nimi `aria-label`/`title`; kuvake `PRIM_ICON` (top, @menu),
  muuten `TAG_ICON`, GRID-chipeissä ryhmän kuvake. "Kaikki" tekstinä.
- **Kuvakkeet** (26.11.2026, oma osio ennen `CAT_ICON`ia): `ICONS` = { avain: { p: [[polku, väri]], l: [polku | [polku, väri]],
  d: [[x, y]], c: [[x, y, r]] } } 24 px ruudukossa (alueet täyttyvät kuvitustyylissä; avoin polku täyttyy, mutta viiva sulkeutuu vain
  Z:llä). `ico(avain, luokka?)` → inline-`<svg class="ic">` (`stroke: currentColor`, viiva 1,6; tyhjä merkkijono tuntemattomalle).
  `ICON_STYLE`: "A" ohut viiva, "B" alueet `--accent` 22 % (`IC_TINT`-värit; **käytössä**), "D" kuvitus (`IC_PAL`, tummassa tilassa CSS:n
  `--ic-cream/glass/milk/steel`), "C" = A + `emoPh` värilaatat (`MAIN_BG`, `.tint`). Kiinteä HTML: `<span class="ici" data-ic="…">`
  (tai `.e`-span etusivulla) täytetään käynnistyksessä. **Punaiset kuvakkeet** `ICON_RED` (pata, viikko, viini, vauva): roolien
  `IC_REDS` (red, red2, wine) alueet täysvärisinä `class="icr"` + `fill: var(--ic-red|--ic-red2|--ic-wine)` (CSS `:root`: #c8321f, #a9241a,
  #9b1f2c; tummassa tilassa kirkkaammat); `.primary`-napissa `.icr` = tekstin väri 30 % (punainen ei erottuisi aksenttinapista). Koko `.ic` = 1,2em (fontin mukaan); paikkakohtaiset koot CSS:ssä (`.cat .e`,
  `.subcard .e`, `.chip.ico`, `.ticons`, `.pth.emo` 26 px, `.shaisle`, `.vbadge`, `header .gear`), tekstin ja kuvakkeen väli chipissä
  `.chip:not(.ico) > .ic`. Vakiot sisältävät kuvakeavaimia: `CAT_ICON`, `SECTIONS`, `TAG_ICON`, `PRIM_ICON`, `GRID`-ryhmät, `AISLES`
  ([avain, nimi, kuvake]), `VALUE_ICON`, `READY_ICON`. Kuvakkeet: viikko (kalenteri), pata, grilli (pallogrilli), kuohu, menu, viini, vauva, kana, nauta,
  lammas, poro, kala, katkarapu, kasvis, linssi, papu, peruna, sienet, feta, marjat, keitto, pasta, pizza, kastike (kastikekulho),
  marinadi (purkki), sose (lusikka), sormiruoka (käsi), alkuruoka, illallinen (lautanen), makeat, uuniruoka (liekki), helppo,
  liha (luullinen liha), top, ajastin, kokkaus (kokin hattu), ostos, ehdota (lamppu), tahteet, kuva, kopioi, kirja, koti, muistio,
  asetukset, haku, tagi, kyna, parsakaali, sailyke, mauste, muut (kassi), timantti, vaaka, raha, tiimalasi, taimi,
  lahja (säästetty pullo, 30.11.2026), tilasto (kolme pylvästä, kellarin tilastot), jaa (avoin laatikko + nuoli ylös, Jaa resepti),
  pakastin (lumihiutale, 9.12.2026), rasia (pakastettu ruoka: rasia kannella), leipa (leipä; myös tagin `leivonta` kuvake, 19.12.2026).
  **Uusi kuvake:** piirrä 24 px ruudukkoon samalla viivalla (pyöristetyt päät, ei täyttöä A-tyylissä), tarkista isona ja 17 px:n
  kokoisena vaaleassa ja tummassa tilassa (Playwright-kuvakaappaus), lisää `ICONS`iin. Älä käytä emojeja käyttöliittymässä.
- **Uusi** (`uusi`-tagi, 29.11.2026): `isNew(r)`, `newPill(teksti)` (`.newtag`, värit `--new` / `--newbg`). Reseptisivulla `.newrow` meta-rivin
  alla (pilleri + muokkaajalle `data-act="tried"`). `triedAsk` = resepti, jonka kokkaustila juuri lopetettiin (vain Uusi + `canEdit`;
  nollautuu toista reseptiä avattaessa): `.newask` cookbarin alla, napit `tried` (päivittää tagit ilman `uusi`, ilmoitus) ja `triedno`.
  `GRID`-ryhmä `["uusi", "taimi", "Uusi", ["uusi"]]` molemmissa ja `PRIMARY.vauvanruoat`, `PRIM_ICON.uusi = "taimi"`.
- **Resepti:** menumerkki oikeassa yläkulmassa avaa menun. Napit "Lisää Top-listalle" (tähtikuvake), "Jaa…" (`data-act="share"`, kaikille)
  ja "Muokkaa" (Poista on lomakkeen alaosassa, ettei sitä paina vahingossa).
  - **Viimeksi syöty** `eatenHtml(r)` metarivillä Lisätty-päivän jälkeen (`.eaten`-spanit): `eatenInfo(r)` = `mealStats` + `planItems`in menneet
    päivät (viimeisin) ja ensimmäinen päivä ≥ tänään (`next`); null, jos viikko piilotettu tai tietoa ei ole. `relDays(iso)` ("eilen", "9 pv sitten",
    "3 viikkoa sitten", "5 kk sitten", "yli vuosi sitten"), `shortDate(iso)` ("21.11." tai "21.11.2025").
  - **Jaa** `shareRecipe(r)` → `recipeText(r)` (teksti, määrät `scaleLine` → `textContent`, vauvanäkymässä `babyMarks`) → `navigator.share({ title, text })`
    suoraan napautuksessa (Safari vaatii käyttäjän eleen; ei awaitia ennen); ilman sitä `shopCopyText` + ilmoitus.
  - **Rakenne** (`renderDetail`): `.dtop` (luokka `.haspic`, jos kuva) = `rimg-top` + `.dinfo` (otsikko, kuvaus, meta,
    vauvalaatikko, annos- ja kokkausnapit); `.dcols` (luokka `.two`, jos sekä ainekset että ohje/muistiinpanot/lähde) =
    `.dcol-ing` (Ainekset + skaalausohje) ja `.dcol-main` (Ohje, Muistiinpanot, Lähde, Viiniksi `recipeWineHtml(r)` = `.winebox`, ei
    vauvanäkymässä); sitten `rimg-end` ja napit. Viiniksi-rivin `data-gowine` avaa viinin (`#detail`-klikkauskäsittelijä).
    **Pystyasento** `@media (min-width: 760px) and (orientation: portrait)` (7.12.2026): `.v-detail .wrap` 1160 px (= koko leveys), `.dcols.two`
    grid `minmax(240px, 2fr) 3fr`, `.dcol-ing` sticky; ajastinpalkki `right: max(30px, …)`. Muistiinpanot `notesHtml(teksti)` → `.notes.rich`
    (`<p>`-kappaleet, `- `/`•`/`*`-rivit `<ul>`), linkit `shortLinks(teksti)` (`URL_RE`, `safeUrl`, verkkotunnus + ↗; myös Lähde).
    **Kuva kokkauksen lopuksi** (7.12.2026): kokkaustilan lopetus asettaa `photoAsk = r.id` (muokkaaja, ei kuvaa); `.newask.photoask` =
    `label.btn.primary[for=cookPhoto]` + `#cookPhoto` (`accept="image/*"`, `.vh`) + `data-act="photono"`. `#detail`-`change` → `saveCookPhoto(r, file)`:
    keskineliö `scaleCanvas` 1200 + 240 → `uploadImages(iso, pieni, kansio)` (yhteinen `imagePicker.upload`in kanssa) → `recipes.update({ image_path })`
    → `signImages`; tila `photoBusy` ("Tallennetaan kuvaa…"). `photoAsk` nollautuu toista reseptiä avattaessa.
    **Vaakataso** `@media (min-width: 960px) and (orientation: landscape)`: `show()` asettaa `body.v-detail` reseptisivulla →
    `.wrap` 1160 px (muut sivut 760 px); `.dcols.two` grid 2fr/3fr, `.dcol-ing` `position: sticky` (top 12 px, max-korkeus
    näytön korkeus, oma vieritys); `.dtop.haspic` grid, kuva 210 px oikealle; annos- ja kokkausnappi vierekkäin vasemmalla.
  - **Tarjoile tämän kanssa** (1.1.2027, oma osio ennen `openRecipe`a): `servedWith(r)` = `served_with`-id:iden reseptit (puuttuvat eli poistetut
    tai piilotetut ohitetaan), `servedFor(r)` = reseptit, joiden `served_with` sisältää tämän. `withBoxHtml(r, st)` → `.withbox` (`.wbh` + `.wpick`-rivit)
    `.dcol-ing`in lopussa ennen `fzBoxHtml`ää (ilman aineksia ennen `.dcol-main`ia), ei vauvanäkymässä. `data-gowith` = lisuke: asettaa
    `cookState(lisuke).servings` = pääruoan annokset, ellei lisuke ole kokkaustilassa; `data-gorecipe` = pääruoka (annokset ennallaan).
    Lomake: `editWith` (id:t järjestyksessä, max `WITH_MAX` 10), `renderWithPick()` = chipit `#f_withlist` (`data-withdel`) ja valikko `#f_withsel`
    (optgroupit Lisukkeet = `lisuke`-tagi, Muut reseptit; ei itseä, valittuja eikä vauvan omia ruokia); näkymättömän reseptin id säilyy. Mukana
    `recipeFormState`issa. `recipeText`: rivi "Tarjoile tämän kanssa: …". Testi: fixtuuriin pääruoka, jolla `served_with` (myös olematon id) ja lisuke.
  - **Vaiheiden numerot:** `ol.steps` ilman selaimen numerointia, CSS-laskuri `counter(step)` `li::before`-elementissä
    (1,7rem Georgia, `--accent`, 34 px oikealle tasattu, teksti 44 px sisennyksellä; kokkaustilassa 60 px). `li.done::before` = ✓.
  - **Ainesten väliotsikot:** `isSub(t)` (rivi päättyy `:`) → `<li class="sub">` ilman kaksoispistettä (data säilyy ennallaan),
    ei luettelomerkkiä, sisennys −20 px (tasan Ainekset-otsikon kanssa), kokkaustilassa ei napautettava eikä alaviivaa.
  - **Annosmäärä:** −/+ -napit (vain jos `servings` on annettu). `scaleLine()` kertoo ainesrivin kaikki luvut
    (`1/2`, `½`, `1,5`, `2–3`, sulkeissa olevat `(400 g)`), mutta ei prosentteja eikä asteita. Kerrotut luvut
    korostetaan. Väliotsikoita (rivi päättyy `:`) ei muuteta. **Ohjeen määrät** (10.12.2026, käyttäjän toive) `scaleStep(teksti, f)` → { html, n }:
    vain luku (myös väli ja murtoluku) + määräyksikkö `STEP_UNIT` (g, kg, dl, l, ml, tl, rkl, kpl, prk, tlk, ps, pkt, oksa, nippu, purkki, tölkki,
    pussi, paketti, rasia, ruukku, annos, viipale, sijamuodot "½ dl:lla") tai annossana (pihvi, pyörykkä, pulla, sämpylä; `STEP_COUNT` →
    kokonaislukuina, kuten kpl, oksa, viipale, annos). Ennallaan: ajat, lämpötilat, mitat (cm), osat, sanalliset luvut ("kahden litran"), suhteet
    ("per", "/", "kerrallaan" seuraavaan lukuun asti, "kohti" koko lauseesta: "½ tl suolaa / 2 l vettä", vauvan "1–1 ½ rkl … ateriaa kohti")
    ja astian koko `STEP_VESSEL` ("uunivuokaan (n. 3 l)", "vetoisuus 3 l", "pata (vetoisuus noin 2½ l)"; 19.12.2026 lisätty perusmuoto pata ja
    "vetoisuus noin"). Korostus `b.sc` kuten aineksissa; kokkaustilassa `timeChips` ajetaan
    skaalatulle HTML:lle. Huomautus `.scalenote` "Myös ohjeen määrät on muutettu (korostettu); ajat ja lämpötilat ovat ennallaan." vain, jos
    jokin ohjeen määrä muuttui (`stepScaled`). Jaa-teksti (`recipeText`) käyttää samaa. Uusi tapaus, jota ei pidä muuttaa → lisää sääntö ja
    testaa `page.evaluate("scaleStep(teksti, 2)")` oikeilla ohjeriveillä (kaikki rivit: SQL `jsonb_array_elements_text(instructions)` ja `~ '[0-9]'`).
  - **🗓️ Viikkoon** (`.cookbtns`-ryhmässä kokkausnapin vieressä, `canPlanHere()` = muokkaaja ja osio `viikko` näkyy): tila `detailPlan`
    = { day, meal } (nollautuu, kun avataan toinen resepti), `defaultPlanSlot()`, `detailPlanHtml()` (`.dplan`: `#dpDays`-chipit
    `data-dpday`, valittu keskitetään; ateria `data-dpmeal`; `.dpnow`). `data-act="dpgo"` asettaa `pickOrigin = "päivä|ateria|resepti"`
    ja `go(#/viikko/lisaa/…/<resepti>)`; `openPick` merkitsee `pick.fromDetail`. Riittää-sivun tallennus → `toast` + `back(resepti)`,
    Peruuta → `back(resepti)` (ei `leaveDeleted`).
  - **Kokkaustila:** "🍳 Aloita kokkaus" pitää näytön päällä (Screen Wake Lock API, haetaan uudelleen kun sovellus
    palaa näkyviin) ja aineksen tai vaiheen voi napauttaa tehdyksi (yliviivaus). Ensimmäinen tekemätön vaihe korostetaan.
    Kokkaustilassa stepper `.stepper.locked` (napit `disabled`, `less`/`more`/`reset` eivät tee mitään), Palauta piilossa, `detailPlan`
    suljetaan ja `.cookbtns`-ryhmässä `data-act="tsheet"` (⏱ Ajastin) Viikkoon-napin tilalla.
  - **Vaiheiden ainekset** (1.12.2026, oma osio ennen `let triedAsk`): `stepIngMap(r)` = `step_ings` → Map vaiheen teksti → [{ l, q }];
    `autoStepIngs(r, vaihe)` = varalla automaattinen tunnistus: `ingTerms(rivi)` (`shopParse(…).clean` jaettuna ja/tai/+/pilkku → `shopTerm`in
    viimeinen sana → `siStem` (yli 5 merkkiä −2, 5 merkkiä −1), `SI_STOP`-sanat pois) ja osuma sanan alusta (`[^a-zåäö0-9]` + termi);
    `ingIndex(r)` (teksti → indeksit, ei väliotsikoita); `stepIngsFor(r, vaihe, map, idx)` → { list: [{ idx, q }], auto }; `stepIngsHtml(...)`
    → `<div class="sings">` > `button.sing[data-sing=idx]` (läpinäkyvä 44 px nappi) > `.sx` (näkyvä pilleri) > `.sxt` (`scaleLine`) + `.sq`
    (osuus) + `.sbm` (`BM_PILL`, luokka `bm-pois`/`bm-jalkeen`). `renderDetail` rakentaa `siMap`/`siIdx` vain kokkaustilassa. `#detail`-klikkaus
    käsittelee `[data-sing]`:n ennen vaiheen rastia: vaihtaa `st.ing`-joukon ja päivittää `.done`-luokan kaikkiin saman indeksin pillereihin ja
    `li[data-ing]`-riviin (ilman uudelleenpiirtoa); aineslistan rivin napautus päivittää pillerit samoin. **Valmis vaihe** (2.12.2026):
    vaiheen rastin jälkeen `syncStepUsed(r, st)` laskee jokaiselle ainekselle sen vaiheet (`stepIngsFor` kaikista vaiheista); kaikki tehty →
    `st.ing` + `st.auto` (vaiheista merkityt), muuten `st.auto`-aines pois; päivittää `.done`-luokat. Käsin rastitettu (aineslista tai pilleri)
    poistetaan `st.auto`sta, joten vaiheen palautus ei koske siihen. `cookState` = { servings, on, ing, st, auto, lockOk }; lopetus tyhjentää.
  - **Kokkausajastin** (25.11.2026, oma osio ennen "Resepti"-osiota): tila `timers` (localStorage `kk_ajastimet`, rivit
    { id, label, rid, ms, end (päättymishetki ms, null = tauolla), left (jäljellä tauolla), extra (väliajan loppu ms) }), `timerSheet`
    (paneeli auki; nollautuu kun resepti tai kokkaustila vaihtuu). Ohjeen ajat: `timeChips(esc-teksti, k)` korvaa `T_RE`-osumat
    (luku tai `T_WORDS`-sana, valinnainen väli "–"/"-", yksikkö minuutti*/min/tunti*/tunni*/h/sekunti*/sek) napeilla
    `<button class="tmr" data-tmr="sek|extra">`; `parseTime` hylkää alle 5 s ja yli `TIMER_MAX_S` (4 h). `renderDetail` käyttää sitä vain
    kokkaustilassa; `#detail`-klikkaus käsittelee `[data-tmr]`:n ennen vaiheen rastia (vaihe ei merkity) ja `[data-tmin]` (paneelin
    pikanapit) ja `[data-tstep]` (oma aika ±). Paneeli `timerSheetHtml()` (`.tsheet`, `container-type: inline-size`: `.tsquick`-ruudukko 5 saraketta,
    `@container` ≥ 520 px 9 saraketta ja kapeampi `.tsgo`; `.tscust` = `.tsstep` (−/+ ja `.tsval` > `#tMin`) + Käynnistä `data-act="tstart"`,
    teksti `#tGoTxt`). Tila `tsMin` (`T_QUICK`, `T_STEP`; localStorage `kk_ajastin_min`, tallennetaan käynnistettäessä) ja `tsName`
    (säilyy uudelleenpiirron yli, tyhjenee käynnistettäessä). `#tMin` = `type="text" inputmode="numeric" pattern="[0-9]*"` (iPadin numerorivi;
    `inputmode="decimal"` antoi iPadilla kirjainnäppäimistön): `#detail`-kuuntelijat `input` (vain numerot, max 3, `syncSheet()` päivittää
    napit ja tekstin ilman uudelleenpiirtoa), `focusin` (valitsee arvon), `focusout` (tyhjä/yli 240 → `tsMin`), Enter = Käynnistä. `startTimer({ sec, extra, label, rid })`
    → `audioUnlock()` + `renderDock()` + `lockScreen()`. Nimet `fmtDur` / `fmtRange` ("6–8 min", "2–2,5 h").
    **Palkki** `#tdock` = `dockEl` (`.tdock` > `.tcard[data-tid]` > `.trow1` (`.tb` = aika `.tt` + nimi `.tl` (`data-topen` → resepti), `.tbtns`),
    säätörivi `.tadj`, edistymispalkki `.bar`): `renderDock()` rakentaa kortit, `tickTimers()` (500 ms välein) päivittää tekstit ja vaihtaa napit
    vain tilan muuttuessa (`data-state` run/pause/ring, säätörivin ollessa auki perään `:adj`; `refreshCards()` pakottaa uudelleen): käynnissä
    ± `data-tadjopen` + ⏸ `data-tpause` + ✕ `data-tdel`, tauolla ± + ▶ + ✕, soi (`.ring`) `data-tadd` "+N min" (extra kerran,
    sitten 60 s) + ✓ `data-tdel`. **Säätö:** `adjId` (auki oleva kortti), `adjTouch(id)` (avaa + 8 s sulkuajastin `adjClose` alusta, null = sulje),
    napit `data-tadj` = `ADJ` sekunteina (−300, −60, 60, 300) ja `data-tadjok`; lisäys `end` (käynnissä) tai `left` (tauolla) ja `ms` (palkin pituus,
    min 1 s); ei, jos jäljelle jäisi alle 1 s (`tickTimers` himmentää miinusnapit); aika välähtää `.tt.bump`. **Poiston varmistus:** `delArm` (kortti,
    jonka ✕ on "Lopeta"-tilassa, `.tdelarm`, tilassa `:del`), `armDel(id)` (4 s paluuajastin `delArmT`, null = peru); `data-tdel` käynnissä
    tai tauolla: 1. napautus virittää, toinen poistaa vasta ≥ 400 ms myöhemmin (`delArmAt`); muu napautus palkissa perii virityksen. Tauko/jatka = SVG-kuvakkeet `ICO_PAUSE` / `ICO_PLAY`
    (`.svgi`, `currentColor`; älä käytä ⏸/▶-merkkejä, iOS piirtää ne emojeina); tauolla `.tt`:n perässä `.tpz` (`tickTimers` päivittää `.tt`:n vain
    tekstin tai tilan muuttuessa, `dataset.v`). Soiva ja näkyvissä → `beep()` 2,5 s välein (Web Audio `tone(seq, gain)`, kolme 880 Hz piippausta,
    `vibrate` jos tuettu). `startTimer` → `startBeep()` (660 + 990 Hz, gain 0,45, `audioLoud(true)` + `loudUntil` = 1,5 s, jottei `tickTimers`
    palauta "auto"-tilaa kesken piippauksen). Lisäaika `snooze(t)`, napin teksti `addLabel(t)` (yhteiset kortille ja hälytysikkunalle).
    **Hälytysikkuna** `#talarm` (`alarmEl`, `.talarm`, z-index 90 palkin päällä, `body.alarm-on` estää vierityksen): `tickTimers` → `renderAlarm(soivat)`
    (piirtää uudelleen vain, kun allekirjoitus id:end:minuutit muuttuu; tyhjä lista piilottaa; ensimmäisellä näytöllä fokus ✓-nappiin).
    Napit `data-aok` (= `removeTimer`), `data-aadd` (= `snooze`), `data-ahide` (lisää soivien `alarmKey(t)` = `id:end` joukkoon `alarmHidden`).
    Vilkkuminen `@keyframes taflash` (askel 50 %: #e8590c ↔ #7c1d0f), `prefers-reduced-motion` → pehmeä `taflashsoft` 2,4 s; kuvake `tashake`.
    Testeissä ikkuna peittää palkin: piilota se (`#talarm [data-ahide]`) ennen palkin nappeja tai käytä ikkunan nappeja.
    **Äänetön tila:** `audioLoud(true)` asettaa soidessa `navigator.audioSession.type = "playback"` (ohittaa äänettömän tilan, keskeyttää muun
    äänen) ja `tickTimers` palauttaa `"auto"`:n (`audioLoud(false)`), kun mikään ei soi tai ajastimia ei ole (oletus "ambient" ja
    "transient" mykistyvät äänettömässä tilassa). Testi: init-skriptissä `navigator.audioSession`-olio, jonka `type`-asetukset kirjataan. `audioUnlock()` luo/jatkaa AudioContextin napautuksessa (iOS vaatii):
    jos sivu on käynyt taustalla (`actxHid`, `visibilitychange` hidden) tai tila on closed/interrupted, vanha suljetaan ja luodaan uusi
    (iOS voi jättää taustalla käyneen kontekstin äänettömäksi, vaikka tila on "running"; WebKit-bugi 291892, erityisesti kotivalikon
    sovellus). Kun ajastimia on, jokainen `touchend`/`click` (capture) kutsuu sitä (EI `pointerdown`: kosketuksen pointerdown ei ole iOS:ssä
    käyttäjän aktivointi). Testi: `visibilityState` ylikirjoitetaan `Object.defineProperty`llä + `visibilitychange`, sitten klikkaus. **Sijainti:** oletus kiinteä alareuna; ≥ 760 px kiinteä oikea alakulma (300 px).
    Reseptisivulla ≥ 760 px (`body.v-detail`, 2.12.2026) kiinteä oikea yläkulma (`top` = turva-alue + 78 px, yläpalkin alla; oikea reuna
    sivun reunan mukaan, vaakatasossa 1160 px), `max-height` + `overflow-y: auto` (monta ajastinta vierii, kortit `flex: none`), leveys 336 px
    ja padding + negatiivinen marginaali varjoa varten (vierivä laatikko leikkaisi sen), `pointer-events: none` laatikolle ja `auto` korteille;
    `body.timers-on .dtop` `padding-right: 312px` (yläosa väistää). `placeDock()` (route, resize, `renderDock`, tilan muutos) vain asettaa
    alareunan tilan: `#tdock` pysyy aina samassa paikassa DOMissa (ennen `#toast`). Alareunassa se asettaa `body.dock-bottom`
    + `--dockh` (palkin korkeus) → sivun alalaitaan tilaa, `.toast` ja `.savebar` palkin yläpuolelle. **Näyttö:** `timersActive()` (jokin
    käynnissä tai soi) pitää Wake Lockin: `route()`, `openRecipe`, kokkaustilan lopetus ja `removeTimer` vapauttavat sen vain, jos
    ajastimia ei ole käynnissä eikä kokata; `visibilitychange` hakee sen uudelleen.
  - Annosmäärä ja kokkaustilan rastit säilyvät muistissa (`cook`-Map) reseptikohtaisesti, kunnes sivu ladataan
    uudelleen, kokkaus lopetetaan tai resepti tallennetaan.
- **Kuvat (reseptit ja viinit):** `imgUrl(item, small)`, `thumbHtml(item, nimi, tall)` (vain viinilista: `.thumb.tall` 44×66 tai
  alkukirjain `.thumb.ph`, rivillä `.item.withpic`; reseptirivin kuva tehdään `recipeItem`issä), viikkosuunnitelman ruokarivin ja
  ehdotuksen kuvake `emoPh(r, "pth")` = `.pth.emo`: `mainIcon(r)` = ensimmäinen `MAIN_ORDER`-tagi → [`TAG_ICON`-avain, `MAIN_BG`-väri],
  muuten lautanen; A-tyylissä viivakuvake `--chip`-laatalla (väri `--ink`), C-tyylissä `.tint` + `--bgc` (tummassa `color-mix` 22 %);
  reseptin kuvaa ei käytetä; ja
  `bigPic(item, alt, "rimg-top"|"rimg-end")` (viineillä `"tall rimg-…"` → `.rimg.tall`: kuva omassa muodossaan). Iso kuva
  renderöidään kahteen kohtaan, ja CSS näyttää alle 600 px leveällä sivun lopussa (ennen nappeja), muuten ylhäällä
  (max 440 px; reseptisivulla vaakatasossa ≥ 960 px otsikon oikealla, 210 px). Vanha `image_url` toimii varalla, jos `image_path` puuttuu.
- **Kuvan lisäys lomakkeessa:** yhteinen `imagePicker(p, aspect)` (`recipePic` = "f" neliö, `winePic` = "w" `2 / 3`; elementit
  `<p>_imgbox, _imgprev, _cropwrap, _crop, _zoom, _imgnote, _imgpick, _imgpaste, _imgundo, _imgdel, _file`). "📷 Lisää kuva" on
  `<label for="<p>_file">`, `accept="image/*"` → iPhonessa kamera tai kuvakirjasto. Kaikki lähteet → `loadBlob(blob)` → rajaus.
  - **📋 Liitä kuva** (`_imgpaste`, 11/2026, esim. Apple Muistiinpanojen kuville: kuvaa pitkään → Kopioi): `navigator.clipboard.read()`
    kutsutaan suoraan napautuksessa (Safari vaatii; iOS näyttää vielä "Liitä"-kuplan). Nappi näkyy vain, jos selain tukee.
    Ei kuvaa → punainen ohje `_imgnote`:ssa (`.hint.err`). Myös ⌘V/Ctrl+V lomakkeessa (`paste`-tapahtuma, vain jos lomake auki;
    tekstikenttään liitetty teksti ohitetaan).
  - **Raahaus** (iPad: Muistiinpanot ja Safari rinnakkain): kuvatiedoston voi pudottaa mihin tahansa lomakkeen `<section>`iin.
    Raahatessa luokka `.dropon` (katkoviivareunus + kiinteä "Pudota kuva tähän" -kupla). Tekstin raahaus kenttiin ennallaan
    (vain `Files`/`image/*`-tyypit otetaan kiinni).
  Rajaus canvasilla (`aspect` = leveys/korkeus; `cropRect()` → `{sx, sy, sw, sh}`, viinin canvas `.cropcv.tall` 240 px leveä): siirto
  sormella, suurennus liukusäätimellä (1–3×) tai kahdella sormella, oletuksena keskeltä. `pic.upload(kansio)` (`scaleCanvas`):
  reseptit 1200×1200 JPEG (laatu 0,85, n. 350 kt) + 240×240 pikkukuva (n. 16 kt), viinit 800×1200 + 240×360; pienennys vaiheittain.
  Tallennus: `applyPic()` ennen rivin tallennusta, `finishPic()` sen jälkeen (vanha kuva poistetaan vasta onnistuneen
  tallennuksen jälkeen; epäonnistunut tallennus poistaa juuri ladatut). Rivin poisto poistaa myös kuvat.
  Tila `pic.kind`: `none` / `keep` / `new` / `removed` (Peru palauttaa edellisen). Kuvan valinta tekee lomakkeesta muutetun.
  **Kuvien metatiedot eivät tallennu** (käyttäjän toive 13.12.2026, tarkistettu testillä: kuva, jossa GPS-sijainti, laite ja aika → tallennetuissa
  JPEGeissä ei EXIF-lohkoa): kuva piirretään canvasille ja tallennetaan uutena JPEGinä (`toBlob`). **Älä koskaan lataa alkuperäistä tiedostoa
  sellaisenaan** Storageen (koskee myös kasvit.html:ää ja tulevia sivuja).
- **Reseptilomake:** tagit valitaan napautettavista chipeistä (`editTags`). Valitun kategorian päärajaukset ensin,
  sitten muut käytössä olevat tagit aakkosjärjestyksessä. Uuden tagin voi kirjoittaa (pilkulla useita) ja lisätä
  "Lisää"-napilla tai Enterillä. Ruudut ⭐ Top-listalla (`f_top`), Uusi (`f_new`, uudella reseptillä valittuna) ja 🍼 Näytä myös vauvan ruoissa (`f_baby`); kun jälkimmäinen on valittu,
  näkyy kenttä 🍼 Vauvaohje (`f_babynotes` → `baby_notes`, tallennetaan vain ristiinmerkitylle, muuten null). Kirjoitettu mutta lisäämätön tagi tallentuu myös. Metatageja ei voi lisätä käsin.
  **Vauvan merkinnät** (`#f_bmwrap` Ohje-kentän alla, näkyy kun `babyCross()`): `renderBabyMarks()` rakentaa ainesriveistä (`bmIngLines()`,
  ilman väliotsikoita) rivit `.bmrow[data-bmi]` = teksti + `<select data-bmk>` (`BM_OPTS`: Ei muutosta / Ei vauvalle / Annoksen jälkeen /
  Muu ohje…, valittu `.on`) + lisätietokenttä `data-bmt` (piilossa ilman valintaa), ja vaiheista `.bmrow[data-bms]` + kenttä `data-bmst`.
  Tila `bmIng` (rivin teksti → { k, t }) ja `bmStep` (teksti → t), `loadBabyMarks(r)` avattaessa; uudelleenrakennus Ainekset/Ohje-kentän
  `change`-tapahtumasta. `carryMarks`: samassa kohdassa muuttunut rivi perii merkinnän, jos vanhaa tekstiä ei enää ole (kirjoitusvirheen
  korjaus). `collectBabyMarks()` → `baby_marks` (null, jos ei ristiinmerkitty tai merkintöjä ei ole; "muu" ilman tekstiä ohitetaan);
  mukana `recipeFormState`issa.
  **Ainekset vaiheittain** (`#f_siwrap.sied` > `#f_silist`, Ohje-kentän alla ennen vauvan merkintöjä; näkyy, kun on sekä aineksia että
  vaiheita): rivi `.sirow[data-sii]` = vaiheen numero ja teksti (lyhennetty 110 merkkiin), valitut ainekset `.sisel` (merkinnättömällä
  `.siauto` "automaattinen") ja `data-siedit` Muokkaa/Valmis; auki olevassa rivissä aineschipit `data-sij` (valittu `.on`). Tila `siMap`
  (vaihe → [{ l, q }]), `siLastIng`/`siLastStep`, `siOpen`; `loadStepIngs(r)` (`openEditor`issa), `siCarry()` (muutettu aines- tai vaiherivi
  perii merkinnät, `carryMarks`), `siCurrent(vaihe, ainekset)`, `renderStepIngs()` (Ainekset/Ohje-kentän `change`). Valmis tai ensimmäinen
  chipin napautus vahvistaa vaiheen (automaattinen lista kopioidaan `siMap`iin). `collectStepIngs()` → `step_ings` (vain vahvistetut vaiheet,
  null jos ei yhtään); mukana `recipeFormState`issa. Osuutta `q` ei muokata lomakkeessa (säilyy; Claude asettaa SQL:llä).
- **Lomakkeiden Tallenna-palkki** `.actions.savebar` (sticky bottom, Tallenna + Peruuta `data-cancel="<näkymän peruutusnappi>"`
  → yleinen click-käsittelijä kutsuu sen `click()`) resepti- ja viinilomakkeessa; virheviesti (`editMsg`, `wineEditMsg`) palkin
  yläpuolella, ja `msg()` näyttää lomakkeen virheet myös `toast`-ilmoituksena. **Kasvavat tekstikentät:** `textarea.grow`
  (ainekset, ohje, muistiinpanot, vauvaohje, viinin muistiinpanot ja kuvaus, juontikerran muistiinpanot), `grow(el)` input-tapahtumassa
  ja `growAll(näkymä)` lomakkeen avauksen jälkeen.
- **Ohjetekstit** `[data-hint="<avain>"]` (`viikko-raahaus`, `kellari-raahaus`, `ostos-alku`, `ostos-rasti`, `ostos-kopio`, `pakastin-otto`): käynnistyksessä
  perään ✕ (`data-hintx`). `applyHints(view)` (`show()`:ssa) laskee näytöt `localStorage`-avaimeen `kk_ohjeet`
  ({ avain: määrä | "x" }; kukin ohje kerran sivun latausta kohden, `hintSeen`); ≥ `HINT_MAX` (5) tai "x" → `.hintoff`. Näkymän loppuun
  lisätään `<p class="hintback">` + "ⓘ Näytä ohjeet" (`.hinti`, `data-hinti`), näkyvissä kun jokin ohje on piilossa; nollaa näkymän
  laskurit. Testeissä aseta `kk_ohjeet` init-skriptillä tai lataa sivu uudelleen (laskuri kasvaa vain latauksittain).
- **Tallentamattomat muutokset:** resepti- ja viinilomake ottavat avattaessa tilannekuvan (`editSnap`, `wineSnap`).
  Peruuta, takaisin-pyyhkäisy ja muut siirtymät kysyvät "Hylätäänkö tallentamattomat muutokset?", jos lomaketta on muutettu.
- **Piilotetut osiot:** `hidden` (Set) = RPC `my_hidden_sections()` `loadAll()`:ssa (adminilla tyhjä). `applyHidden()` piilottaa
  etusivun kortit (`SECTIONS`-avaimet; `data-nav` menus→menut, wines→viinit) ja lomakkeen menukentän. `renderRoute()` ohjaa
  piilotetun kategorian, `menut`/`viinit`/`uusi-viini`-osoitteet etusivulle; `…/vauva` ilman vauvaohjetta, jos vauva piilossa.
  Menumerkit, "Menut"-rajaus ja `allMenus()` tyhjenevät, jos menut piilossa. Lomakkeen kategoriavalinta rakennetaan näkyvistä
  kategorioista + reseptin nykyinen (`CAT_ICON`). Piilossa olevat `f_baby`/`f_babynotes`/`f_menu` säilyttävät arvonsa tallennuksessa.
  Kaikki osiot piilossa (`allHidden()`) → etusivulla "Tervetuloa! Sinulle ei ole vielä avattu…". Ei yhtään reseptikategoriaa →
  "Kaikki reseptit" ja "+ Uusi resepti" piiloon.
- **Yläpalkki** (`header`): otsikko vasemmalla, `.hbtns` oikealla: `#kotiLink` (talokuvake, `a.gear`, vain Kodista tultaessa:
  `document.referrer` koti.html → `sessionStorage kv_koti`, 14.12.2026), `#adminBtn` (⚙️, luokka `.gear`, vain adminille, ei
  Hallinta-sivulla) ja `#logoutBtn` (vain muille kuin adminille, `show()` piilottaa `isAdmin`-tiedolla).
- **Hallinta** (vain admin): ylärivillä (`.admintop`) ← Etusivu ja Kirjaudu ulos (`#adminLogoutBtn`, sama `sb.auth.signOut()`).
  Perheen pääsylista RPC-funktioiden kautta. Jokaisella rivillä oikeusmerkki
  (admin / saa muokata / vain luku / ei pääsyä) ja napit Salli muokkaus / Poista muokkausoikeus, Tee adminiksi /
  Poista admin, Poista pääsy. Lisäyslomakkeessa "Saa lisätä ja muokata" on oletuksena pois (admin-ruutu valitsee
  ja lukitsee sen). "Anna lukuoikeus" listalta puuttuvalle = vain luku. Ei-admin-jäsenillä rivi "Näkyy etusivulla": 9 chippiä (`SECTIONS`; Kasvit = oma sivu)
  (`data-act="vis"`, päällä = näkyy, yliviivattu `.chip.off` = piilossa) → `admin_set_hidden`; tilarivillä "piilotettu: …".
- **Vain lukuoikeus** (`canEdit` = RPC `can_i_edit`): `body.readonly` piilottaa `.edit-only`-napit (+ Uusi).
  Reseptin Top- ja Muokkaa-napit sekä viinin Muokkaa jätetään renderöimättä. Lomakkeiden osoitteet
  (`…/muokkaa`, `#/uusi-resepti`, `#/uusi-viini`) ohjautuvat etusivulle. Annosmäärä ja kokkaustila toimivat kaikille.
  Tietokanta estää muokkauksen joka tapauksessa (RLS), käyttöliittymä vain siistii näkymän.
- **Viikkosuunnitelma** (osio `viikko`, 11/2026). Tila: `planItems` (meal_plan-rivit), `planNotes` (Map päivä → muistiinpano),
  `ppm` (annosta per ateria), `planWeek` (näytettävän viikon maanantai), `openPast` (avatut menneet päivät), `noteEdit`.
  Päivät ovat paikallisia `YYYY-MM-DD`-merkkijonoja: apurit `isoOf`, `dateOf`, `addDays`, `mondayOf`, `isoWeek` (ISO-viikko),
  `dayShort` ("ke 11.11."), `dayLabel` ("Ke 11.11."), `weekRange`, `weekHash` (tämä viikko → `#/viikko`). `MEALS` = lounas/päivällinen.
  - **Etusivun kortti** `#wkCard` (`renderPlanCard` → `planCardDay(päivä, otsikko, tyhjäteksti)`): viikko + tämän päivän ateriat,
    klo `CARD_TOMORROW_HOUR` (18) jälkeen myös huominen (`.wknext`; piirretään uudelleen, kun sovellus palaa näkyviin etusivulla);
    ruoan napautus avaa reseptin.
  - **Viikkonäkymä** (`renderPlan`, `dayHtml`, `planItemHtml`): päiväkortit, tänään korostettu (`.day.now`). Menneet päivät
    `.day.compact` (päivä + ruokien nimet), napautus (`data-expand`) avaa, "Pienennä" (`data-collapse`) sulkee. Ruoka-rivi:
    pääraaka-aineen kuvake `emoPh` (myös kuvallisille resepteille) tai vapaalla tekstillä alkukirjain katkoviivareunuksella, nimi, metarivi (aika · tagikuvakkeet · annokset, tähteillä
    "tähteet ti päivällisestä" toistokuvakkeella). Rivin napautus `openFromPlan(it)` asettaa reseptin annosmäärän (`cookState(r).servings`,
    tähteillä alkuperäisen rivin `servings`) ja avaa reseptin; vapaa teksti avaa muokkauksen. Muokkaajalle `+` (lisää aterialle),
    `⋯` (muokkaus), tyhjässä ateriassa "+ Lisää lounas"; päivän nimi on muokkaajalle nappi `.dn.dnbtn` `data-note` (muistiinpano,
    `upsert`/`delete` meal_plan_notes; 7.12.2026, ennen erillinen 📝 `.iconbtn`).
    Tyhjä ateria, mikä tahansa päivä (ei ehdotusta, ei ehdotuksen tähteitä, ei "Ei enempää ehdotuksia") = `.meal.mlite`: otsikkorivillä
    `.mlbtns` = 💡 (`.sone`, `data-sone`, vain tänään ja tulevat) ja + (`data-add`); `data-slot` säilyy, joten se on raahauskohde.
    Lukijalle ei nappeja, tyhjä ateria "–".
    **Lauantain viiniehdotus** (30.11.2026) `satWineHtml(day, its)`: lauantain päivällinen (tänään tai tulevat), ensimmäinen ei-tähde-resepti,
    jolle `cellarPicks(r, 1)` löytää pullon → `<button class="pwine" data-gowine>` ruokarivien alle (ei raahattava; `#days`-klikkaus avaa viinin).
    Ei, jos viinit on piilotettu.
  - **Valmisruoat** (9.12.2026): `recipes`-rivejä tagilla `READY_TAG` = "valmisruoka" (+ pääraaka-aineen tagi kala / kana / liha / kasvis, muu =
    ei tagia; `READY_MAINS`, `readyMain(rm)`, `readyTags(main)`), ilman aineksia ja ohjetta. `loadAll()` jakaa rivit: `recipes` (kaikki muu) ja
    `readyMeals`, joten valmisruoat eivät näy missään reseptejä listaavassa (listat, haku, ehdotukset, viinit, juontikerran ruokavalikko,
    `#/resepti/<id>` → etusivu). Apurit: `readyById`, `readyOf(it)`, `titleOf` (resepti → valmisruoka → `meal_plan.title`), `readyNorm`,
    `readyByName` (nimen vertailu), `readyPh(rm, cls)` (kuvake `P_ICON[readyMain]`), `readyChips(valittu, attr)`, `ensureReady(nimi, main)`
    (olemassa oleva samalla nimellä tai insert → `readyMeals`). `proteinOf`: liha = nauta | lammas | liha. `isMeta` sisältää `valmisruoka`n
    (lomakkeessa sitä ei voi lisätä reseptille). Lisäyssivulla `#paReady` (`.chips.scroll.rmchips`, `data-rmadd` → `addReady(rm, btn)`),
    `#paMainWrap` (näkyy, kun kentässä on nimi, joka ei ole valmisruoka) > `#paMain` (`data-pamain`, tila `paMainSel`, uudelleen napautus poistaa)
    + `#paMainHint`; `renderPaReady()` (`openPlanAdd` ja `#paOwn` input); `#paOwnForm`-submit: osuma tai valinta → valmisruoka, muuten vapaa teksti
    (molemmissa ilmoitus + Kumoa). Viikon rivi `planItemHtml`: `readyPh` + meta "valmisruoka"; avaus (`openFromPlan`) = muokkaussivu.
    Muokkaussivu: `piState.rmName`, `piState.main` (valmisruoalla aina valittu; omalla merkinnällä valinta = muunto, alussa valittuna saman
    nimisen valmisruoan pääraaka-aine), `#piRmName`, `#piMain` (`data-pimain`), `data-act="rmdel"` (confirm → `meal_plan.title` = nimi, recipes
    delete, FK `recipe_id` → null). Tallennus: valmisruoan nimi/tagit `recipes.update` + kaikkien sen `meal_plan`-rivien `title`; nimitörmäys →
    virhe. Ostoslista `shopModel`: `recipeOf(it) || readyOf(it)`, valmisruoan ainesrivi = nimi, kortissa `ready` (meta "valmisruoka", ei
    Yhteishyvää). Ehdotusten `suggContext` laskee valmisruoat pääaineksiin. Toisella laitteella lisätty valmisruoka: `loadPlan()` → `syncReadyMeals()`
    hakee valmisruoat (`contains("tags", ["valmisruoka"])`), kun suunnitelmassa on uusi tuntematon `recipe_id` (kerran per id, `readyChecked`).
  - **Lisäys** (`openPlanAdd`, `renderPlanAdd`): ✏️ Valmisruoka tai oma merkintä (ks. edellä) tai resepti: haku (kaikista näkyvistä
    resepteistä), kategoriachipit (näkyvät kategoriat), ryhmächipit (`GRID`-ryhmät / grillillä ja vauvalla `primOf`), järjestys `#paSort` =
    oma `paSortMode` (7.12.2026; localStorage `kk_lisays_jarjestys`, oletus `SORTS.suosikit` = `favScore` (valmistuskerrat + Top 3) → viimeksi syöty
    → nimi; ei muuta muiden listojen `sortMode`a). Rivi `paItem(r)` = `.paitem` > `recipeItem(r, false, false, paEaten(r))` (4. parametri =
    lisärivi `.m.eatm` `eatenInfo`sta) + `.paq` `data-qadd` → `quickAdd(r, btn)`: `suggestMeals`, `servingsFor`, `leftoverSlots(päivä, ateria, n − 1)`
    → `insertPlanned(r, päivä, ateria, annokset, paikat)` (yhteinen `savePick`in kanssa, palauttaa { ids, error }) → `back(viikko)` +
    `addedToast` (ilmoitus + Kumoa).
  - **Riittää** (`openPick`, `renderPick`, `savePick`, tila `pick`): `MEAL_COUNTS` = 1 / 2 / 3 / 4 ateriaan (sama muokkaussivulla; napit `.chips.seg.mealn`
    aina yhdellä rivillä, < 600 px luku ja "ateriaan" allekkain), ehdotus `suggestMeals` = floor(servings ÷ ppm), enintään 3,
    annokset `servingsFor` = max(reseptin annokset, ateriat × ppm). Tähteet `leftoverSlots(päivä, ateria, n, keep, busy, maxDay)`:
    seuraavat vapaat paikat aikajärjestyksessä (`slotsAfter`) seuraavasta päivästä alkaen (ei koskaan samalle päivälle), joille `leftoverOk` = kotiateria
    (`isHomeMeal`: päivällinen tai la/su lounas) eikä oma päivällinen (`isOwnDinner`: la/su päivällinen); ilman `maxDay`:ta
    varalla seuraavat päivälliset (valitut säilyvät, kun ateriamäärää muutetaan); jokaisen paikan voi vaihtaa valinnasta (myös arkilounaaksi)
    (5 viikkoa eteenpäin, varatut merkitty). "noin [2] annosta" -valinta tallentaa `plan_settings.portions_per_meal`.
  - **Muokkaus** (`openPlanItem`, `renderPlanItem`, tila `piState`): päivä + ateria (siirto, uusi `sort` kohdeaterian loppuun; alkuperäisen
    ruoan tähteet `piFollow(it)` = `followLeftovers`, esikatselu `#piFollow` valintaa muutettaessa `showPiFollow()`, tallennus `saveMoves`;
    tähteen omaa siirtoa ei rajoiteta),
    annokset (vain alkuperäinen reseptirivi), vapaan tekstin nimi, 📖 Avaa resepti, Poista. Poisto ilman vahvistusta (7.12.2026): tähteellisellä
    ruoalla kaksi nappia (`data-act="del" data-with="1"` = myös tähteet; muuten tähteet jäävät, FK `leftover_of` → null), ilmoituksessa Kumoa.
    Tallennus: ilmoitus "Siirretty: … → ke 9.12. päivällinen" / "Tallennettu" (+ tähteiden viesti) ja Kumoa.
    **Tähteiden määrä** (1.12.2026, vain alkuperäinen reseptirivi: `piState.lo` = ei tähde ja `recipe_id`): `piState.slots` = [{ id | null, day,
    meal }] (`bySlot`-järjestys), `meals`, `touched`; `#piLo` = `renderPiLo()` → `piLoHtml(it)` (chipit `data-pimeals`, valmistusrivi + `.slot`-rivit,
    valinta `data-pislot` = `slotOptions(sel, päivä, ateria, ignore)`, uusi = "· uusi", poistuvat `piLefts` tekstinä). Lisäys `piPlace(it, n, keep)` =
    `leftoverSlots(…, ignore = piIgnore(it))` (ruoka itse ja sen nykyiset tähteet eivät ole varauksia; sama `slotTaken` merkitsee "(varattu)").
    Päivän/aterian vaihto `piSyncSlots`: koskematta `piFollowSlots` (followLeftovers kuten ennen, `#piFollow`-viesti), muutettuna valmistusta
    myöhemmät säilyvät ja muut sijoitetaan uudelleen (`#piFollow` piilossa). Tallennus: ero nykyisiin tähteisiin → `saveMoves` (siirrot; poistuvan
    rivin id käytetään uuden paikan riviksi), insert (`leftover: true, leftover_of`), `delete().in`; muutettuna validointi (tähde ei ennen
    valmistusta) ja ilmoitus "Tähteet: …" / "Tähteet poistettu", koskematta `followMsg`. Tähteen sivun `data-act="orig"` →
    `go(#/viikko/ruoka/<alkuperäinen>, { replace: true })`.
  - **Lisukkeet** (1.1.2027, oma lohko `origOf`in jälkeen): `meal_plan.sides` = reseptien id:t alkuperäisellä ruokarivillä (**ei omia rivejä**, joten
    siirto, poisto, raahaus ja Kumoa toimivat itsestään; `PLAN_COLS` ja `planRow` sisältävät sarakkeen). `sidesOf(it)` (näkyvät reseptit, tähteillä tyhjä),
    `defaultSides(r)` = `servedWith`-id:t, `sidesTxt(lista)` (" + A + B"), `planName(it)` (menneet päivät, ilmoitukset), `canSide(r, st)` (ei `NOT_MAIN`
    eikä vauvan ruoille, paitsi jos lisukkeita jo on). Valinta yhteinen `pick`ille ja `piState`lle: tila `sides` (valitut, tallennetaan) + `sideList`
    (näytettävät rivit), `initSides`, `sidesHtml(st, r, otsikko)` (`.siderow` > `.sidepick` `data-side` + `.sidechg` = läpinäkyvä `<select data-sidechg>`
    "Vaihda"-tekstin päällä; `.sideadd` `data-sideadd`), `sideToggle`, `sideChange`. Valikon vaihtoehdot `sideOptions(ohitettavat)` (sama reseptilomakkeessa).
    Muokkaussivulla `#piSides` / `renderPiSides()`. Viikon rivi `.pi.hs` > `.pside` `data-openside="<rivi>|<resepti>"` → `openSide` (myös etusivun
    kortti ja ostoslistan otsikko). Ostoslistan `shopModel` tekee lisukkeesta näennäisen rivin `{ ...it, recipe_id, sideOf: pääruoan rivi }`: rastin avain
    sisältää lisukkeen id:n (ettei sama aines rastitu molemmista), `yhKey` päättyy `yh` + id:n 8 ensimmäistä merkkiä. Sulatusmuistutus
    (`fzThawCalc`) ja Viimeksi syöty (`eatenInfo`, RPC) ottavat lisukkeet huomioon. Testi `t_lisuke.py`: fixtuurin rivit, joilla `sides` (myös olematon id),
    vaihto `select_option("[data-sidechg]", id)`, raahaus lisukeriviltä; rajaa valitsimet näkymään (`#pp` / `#piSides`).
  - Näytettävä nimi on reseptin tai valmisruoan nykyinen nimi (`titleOf`), `meal_plan.title` on varalla (vapaa teksti, poistettu tai piilotettu resepti).
  - **Ehdotukset** (vain muistissa, ei tietokannassa ennen hyväksyntää; nollautuvat viikkoa vaihdettaessa `resetSuggestions()`).
    Tila: `suggOn` (koko viikko), `suggAsked` (yksittäin pyydetyt / hylätyt paikat), `suggPick` (paikka → valittu resepti,
    pysyy kunnes hyväksytään tai hylätään), `suggRejected` (viikon hylätyt reseptit), `suggSkip` (tyhjäksi jätetyt paikat,
    `skipSuggestion`; 💡 poistaa paikan sieltä). `computeSuggestions()` (ajetaan joka
    `renderPlan()`:ssa) laskee `sugg` (paikka → { rid, meals, servings, slots }) ja `suggReserved` (ehdotuksen tähteiden paikat,
    näkyvät korostettuna "💡 Ehdotuksen tähteet", `.sresv` sama tausta kuin `.sugg`), vain tänään ja tulevat päivät:
    1) päivällisille valitaan ensin resepti (`suggPick`), jotta lounas tietää saman päivän päivällisen työläyden (`ctx.dinnerPrep`);
    2) paikat **aikajärjestyksessä** (ma lounas, ma päivällinen, …). Automaattisesti (`suggOn`) vain kotiateriat, arkilounas vain
    `suggAsked`-pyynnöstä. Tähteet `leftoverSlots(…, busy = varatut/tyhjäksi jätetyt, maxDay)` enintään 2 pv päähän ja viikon
    sisällä (vain sunnuntain päivällisen tähteet ma–ti); ateriamäärä = 1 + löytyneet paikat. Suunnitellut ruoat estävät tähteet
    (pysyvät paikallaan); jos tähteet tulevat hyväksymättömän ehdotuksen paikalle, sen resepti siirtyy (`carry`; ei samalla kierroksella
    arvottuja `fresh` – korjattu 7.12.2026, muuten seuraavan arkipäivän ehdotus vaihtui joka `renderPlan`issa) seuraavaan saman
    tyypin (`slotKind`: arkipäivällinen ma–pe / viikonlopun lounas) vapaaseen paikkaan (avain vaihtuu, `suggAsked` siirtyy mukana);
    viikon lopussa siirtymättä jääneet pudotetaan. Ateriat `suggMealsFor` = sunnuntain päivällinen 3, muuten `suggestMeals`.
    Valinta `chooseSuggestion`: joukko `suggPool` (pääruoat: ei `NOT_MAIN` = kastike/marinadi/lisuke/alkuruoka/makeat/leivonta;
    arkiruoka + la–su päivälliselle viikonloppuherkkujen illallinen/pasta (`fancyMain`) + pe päivälliselle niistä nopeat
    (`isFridayDinner`, `prep_minutes` ≤ `FRIDAY_TREAT_MAX` 30, puuttuva aika ei kelpaa); `grilli`-tagilliset vain touko–syyskuussa `grillSeason(day)`
    (`GRILL_MONTHS`), ja kaudella myös Grillin omat (`catOf` = grilli)), pois hylätyt, muiden paikkojen valinnat ja ±14 päivän
    sisällä suunnitellut (jos ei löydy, sallitaan muut kuin saman viikon). Painotettu arvonta `suggScore`: lounas kevyt ja nopea
    (≤ 20 min ×1,5, ≤ 30 ×1, keitto/kasvis/helppo/pasta ×1,3, uuni/pata ×0,5; jos saman päivän päivällinen ≥ 60 min, lounas ≤ 20 min),
    arkipäivällinen (myös pe) ≤ 45 min (pe viikonloppuherkku ×`FRIDAY_TREAT_W` 2), la pääherkku ja työläs (≥ 90 min ×2,5, ≥ 60 ×1,6, viikonloppuherkut ×4), su iso satsi
    (≥ 6 annosta ×3, pata/keitto/uuni/linssi ×2, muut ×0,3, viikonloppuherkut ×0,3), Top ×2, pääaines (`proteinOf`: kala/poro/liha/kana/kasvis) ei samaa viereisinä päivinä (×0,15), ≥ 2 kertaa viikossa ×0,4,
    puuttuva kala tai kasvis ×1,8, lopuksi sesonki `seasonOf(r, päivä).w`: `SEASON` = [nimi, regex, kuukaudet, kerroin kauden ulkopuolella],
    `seasonHits(r)` (ainesrivit pienaakkosina ilman väliotsikoita ja `NOT_FRESH`-rivejä: murska, pyree, sose, kastike, säilyke, purkki, tölkki/tlk,
    pakaste, kuivattu, passata, mehu, hillo, jauhe, liemi; välimuisti `seasonCache` reseptin `updated_at`in mukaan); `label` (enintään 2 nimeä)
    → `suggHtml` rivi `.pm.sseason` (väri `--new`). Uusi sesonkiraaka-aine → rivi `SEASON`iin (regexin pitää välttää sekaannukset: `parsa(?!kaal)`,
    ravut ilman katkarapuja, kurpitsa ilman kesäkurpitsaa); unohtunut suosikki `forgotten(r, päivä)` (Top tai `mealStats.times` ≥ `TOP_CAND_MIN`,
    `last` ≤ päivä − `FORGOT_DAYS` (42); ilman historiaa vain Top ja vasta kun `HISTORY_START` (2026-11-11) ≤ päivä − 42) → ×1,3 ja rivi
    `.pm.sforgot` (Top-tähti + "Unohtunut suosikki: viimeksi …" `relDays`). ✓ = `acceptSuggestions(keys)` (alkuperäiset yhdellä insertillä, tähteet toisella),
    ↻ Toinen = `rejectSuggestion`, Jätä tyhjäksi = `skipSuggestion`, nimen tai 📖-napin (`.sgview`) napautus = `openSuggestion(key, replace?)` →
    `#/resepti/<id>/ehdotus/<päivä>/<ateria>` (`suggUrl`; asettaa `cookState(r).servings` = ehdotuksen annokset). Reitti asettaa
    `detailSugg` (paikka-avain; vain `canEdit`), `renderDetail` näyttää `suggBoxHtml(r)` (`.sugg.dsugg`) vain, jos `curSugg(r)` = muistissa oleva
    ehdotus samalle reseptille (uudelleenlatauksen jälkeen ei palkkia). Napit `data-dsug` → `detailSuggAct`: `ok` = `acceptSuggestions([key])`
    + ilmoitus + `back(viikko)` (virheessä ilmoitus, sivu jää); `no` = `rejectSuggestion` + uusi ehdotus samaan paikkaan avataan korvaten
    historiarivin (takaisin-ele → viikko), ilman uutta → ilmoitus + viikko; `adj` = `adjustSuggestion` → Riittää-sivu ehdotuksen arvoilla
    (`pick.fromSugg`, `go(…, {replace:true})`, joten tallennus ja Peruuta palaavat yhden askeleen viikkoon). `suggPinned` = raahaamalla paikalleen siirretyt ehdotukset: tähteet eivät vie paikkaa
    (`busy`) eikä niitä siirretä (`carry` ohittaa); poistuu, kun paikka suunnitellaan, tyhjennetään tai ehdotukset piilotetaan.
  - **Siirto raahaamalla** (vain muokkaajalle; vihje `#dragHint`): raahattavat `[data-drag]` = suunniteltu ruoka `p:<id>` (`.pi`)
    ja ehdotus `s:<paikka>` (`.sugg`), kohteet `.meal[data-slot="päivä|ateria"]` (tiivistetyt menneet päivät eivät ole kohteita).
    Pitkä painallus (`DRAG_DELAY` 350 ms, liike > 10 px ennen sitä = vieritys) → haamukortti `.dragghost` seuraa sormea,
    lähde `.dragsrc`, automaattinen vieritys reunoilla, iPhonessa `touchmove` estetään raahauksen aikana; pitkän painalluksen
    jälkeinen klikkaus ohitetaan (`dragJustEnded`). `planMove(src, kohde, kohteenRuoka)` = kuivaharjoitus: ruoka → tyhjä
    (ehdotus siirtyy lähtöpaikalle, jos kohteessa oli ehdotus) / ruoka ↔ ruoka (sormen alla oleva tai ensimmäinen) /
    ehdotus ↔ koko ateria (kaikki kohteen ruoat lähtöpaikalle) / ehdotus ↔ ehdotus / ehdotus → tyhjä (vanha paikka `suggSkip`).
    **Tähteet** `followLeftovers(moves, fixed, sk)` (18.11.2026): tarkistaa siirtyneiden ruokien tähteet ja siirtyneet tähderivit
    (paitsi `fixed` = itse raahattu tähde ja menneet). Kelpaa = `pos(tähde).day > pos(ruoka).day` ja ≤ +`leftDays(ruoka)` pv (2, tai 3 kun tähteitä on vähintään 3) → pysyy. Muut (järjestys:
    ruoan uusi paikka, tähteen vanha paikka) → ehdokkaat `slotsAfter` `leftDays` pv sisällä, ei samana päivänä, `leftoverOk`; ensin paikka ilman
    ruokaa ja ehdotusta (`sk` = ehdotusten paikat siirron jälkeen), sitten ilman ruokaa, lopuksi vähiten täytetty (`stacked`, varalla
    seuraavan päivän päivällinen). Varaukset lasketaan siirron jälkeisillä paikoilla; sort = paikan suurin + 1. Täydentää `moves`-mapin
    ja palauttaa `[{ id, title, day, meal, stacked }]` → `followMsg(f, done)` ("Tähteet siirtyvät / siirrettiin: …", varatussa
    "(samassa ateriassa on jo ruokaa)"). `planMove` palauttaa `follow`; raahatessa ilmoitus `toast(…, false, 0)`, pudotuksen jälkeen 6 s.
    Itse raahattu tähde: valmistuksen jälkeen (`slotRank`) ja enintään `leftDays` pv → muuten `{ ok: false, reason }`: kohde `.meal.drop-bad` ja
    haamu `.dragghost.bad` punaisina, ilmoitus `toast()` (alhaalla, `#toast`), pudotuksessa lähdekortti välähtää punaisena (`.flashbad`).
    `applyMove`: ehdotusten avaimet (`suggPick`, kiinnitys `pinSlot`) + rivien `day/meal/sort`-päivitykset `saveMoves(list)` (vaihdossa sort vaihtuu);
    ilmoitus "Siirretty: … → to 10.12. päivällinen" (+ tähteet) tai "Ehdotus siirretty." ja Kumoa.
  - **Kumoa** (7.12.2026, `toast`in jälkeen): `toast(teksti, virhe, ms, undo)` – funktio `undo` lisää napin `.tundo` (ilmoitus `.toast.act`
    on silloin napautettava), `UNDO_MS` 8 s. `restorePlan(before, added, extra, viesti)`: `added`-rivit poistetaan, `before`-tilannekuvan
    (`planSnap(ids)`, kopiot) puuttuvat rivit lisätään samoilla id:illä (alkuperäiset ennen tähteitä, `planRow`) ja muuttuneet (`PLAN_COLS`)
    palautetaan; `extra.checks` = ostoslistan rastit [[avain, arvo]] → `shopSet` (piirtää ostoslistan vain `shopView`ssä), `extra.sugg` =
    `suggSnap()` → `suggRestore`. Lopuksi `planRerender()` (viikko, etusivun kortti, ostoslista tai resepti). Pakastin: `fzTake`-palautukset
    tehdään erikseen (`fzReturn`) restorePlanin jälkeen. Käytössä: `addedToast`
    (Riittää-sivu, +), `acceptSuggestions`, `applyMove`, muokkaussivun tallennus ja poisto.
- **Ostoslista** (`shopView`, 15.11.2026). `#shopBtn` (`.cellarpill` viikkosuunnitelman `.whead`-otsikkorivillä) → `go(#/viikko/ostoslista[/<maanantai>])`
  (alkupäivä = tulevan viikon maanantai, jos sitä katsotaan, muuten tänään) → `openShop(start)` → `renderShop()`; `refreshPlan()` piirtää
  näkymän uudelleen, kun muiden muutokset tulevat. Tila `shop` = { start, days (Set), custom }: `shopDaysAvail()` = päivät start…start+13
  (`SHOP_SPAN`), joilla on muu kuin tähderivi; ilman käyttäjän valintaa (`custom`) valittuina start…start+6. `#shDays`-chipit
  (`data-shday`), `#shMode` (`data-shmode` resepti / az, muistetaan `localStorage`-avaimella `kk_ostosjarjestys`).
  - **Malli** `shopModel()`: valittujen päivien rivit ilman tähteitä (`!leftover`) aikajärjestyksessä (`shopRank`); resepti → kortti
    { it, r, f = suunnitellut annokset ÷ reseptin annokset, lines }, vapaa teksti tai näkymätön resepti → "Ei aineksia" -kortti.
    Ainesrivi: väliotsikko (`isSub`) `{ sub }`, muuten `shopLabel` ("Lisäksi: 4 pitaleipää" → "4 pitaleipää") → `shopSplit`
    ("50 g voita + 2 rkl oliiviöljyä" = kaksi osaa, jos jokainen alkaa määrällä) → `shopParse(osa)`; vesi (`water`: "vettä…",
    "pastan keitinvettä") pudotetaan, pelkkä vesi → rivi pois. Rivin `html` = `scaleLine(rivi, f)`, osilla oma `html`.
  - **Rastit** `shopChecked` (avain → päivä, tai `"0"` = käyttäjä poisti perusaineen oletusrastin) = taulu `shop_checks` (17.11.2026).
    `loadPlan()` hakee ne (`loadShopChecks()`: vain tämän päivän ja tulevien suunnitelmarivien, `meal_plan!inner(day)` + `gte("meal_plan.day")`;
    virheessä varalla kaikki) → `setShopChecks(rows, t0)`. Kaikki muutokset `shopSet([[avain, arvo | null]])`: heti näkyviin
    (`renderShop`), tallennus jonossa `shopQueue` (järjestys säilyy nopeissa napautuksissa): upsert (`onConflict: "key"`) ja `delete().in("key")`.
    `shopPend` (avain → { v, n, done }) estää uudelleenhakua palauttamasta vanhaa arvoa: kesken oleva tai haun alkamisen jälkeen
    valmistunut muutos pidetään päällä. Virheessä ilmoitus + `refreshPlan(true)` (tila kannasta). Avoin lista haetaan 10 s välein
    (`setInterval`, vain `shopView` näkyvissä); `refreshPlan` ei piirrä, jos `planSig()` (suunnitelma, muistiinpanot, ppm, perusaineet,
    rastit) ei muuttunut, eikä piirrä ostoslistaa, kun perusaineen lisäyskenttä `#shPanIn` on aktiivinen.
    **Siirto:** `migrateLocalChecks()` (`loadAll()`:n lopussa) vie laitteen vanhat `kk_ostoslista`-rastit kerran tauluun (`ignoreDuplicates`,
    ei korvaa muiden rasteja; vain olemassa olevien suunnitelmarivien) ja poistaa avaimen.
    Rastitettu = `shopIsCk(k)`: arvo on ja ≠ `"0"`, tai arvoa ei ole ja osa on perusaine (`shopPantryKeys`). `shopToggle` tallentaa
    perusaineelle poiston arvona `"0"` ja rastin poistamalla arvon (muuttumattomat ohitetaan). Kortin "↺ Peru" ja "Poista rastit"
    (`shopReset`) poistavat arvot = alkutila. Avain = `<meal_plan.id>:<hashStr(rivin
    alkuperäinen teksti + "#" + osan numero)>`, joten rasti katoaa, jos reseptin rivi muuttuu; poistetun suunnitelmarivin rastit
    poistuvat kannasta (FK on delete cascade). Näkymän rivi (`data-shi` = indeksi `shopState.lines`iin) rastittaa kaikki osansa; `data-shall` =
    kortin kaikki; `data-shopen` = `openFromPlan` (resepti suunnitellulla annosmäärällä). Luokka `.shline.ok` (EI `done`: `li.done` on
    kokkaustilan globaali tyyli).
  - **Tulkinta** `shopParse` → { lo, hi (skaalattuina, g/kg/mg → g, dl/l/ml/cl → dl), unit (`SH_UNIT`: g, dl, tl, rkl, prk, tlk, ps, pkt, rs,
    kpl, ruukku, pallo, oksa, nippu, viipale, annos, pala), clean (`shopClean`: sulut, pilkun jälkeinen osa ilman desimaalipilkkua ja perään
    tulevat kuvaukset `SH_TRAIL` pois, esim. "hienonnettuna", "paistamiseen", "myllystä"), sort (alun laatusanat `SH_ADJ`/`SH_SIZE`/`SH_FUZZY`
    pois), key (koko, sumea määrä ja valmistustapa `SH_PREP` pois, laatusanat säilyvät: "tuoretta" / "kuivattua basilikaa" eri riveinä;
    viimeinen sana perusmuotoon `shopStem`: "sipulia" → "sipuli", "valkosipulinkynttä" → "valkosipulinkynsi", "perunoita" → "peruna";
    valinnainen "(…)" saa etuliitteen `?` eikä yhdisty), water }. Määrä voi olla myös lopussa ("spagettia n. 400 g").
  - **Osastoittain** (`shopMode` = `"az"`, vanha nimi Kaikki A–Ö) `shopGroups(cards)`: osat ryhmitellään `key`llä; resepteittäin rastitetut osat eivät kuulu yhteismäärään. Yksi osa →
    alkuperäinen skaalattu teksti; useampi → yksiköittäiset summat `shopQty` (≥ 1000 g → kg, ≥ 10 dl → l, sanayksiköt taivutettuina) +
    nimi; yksiköttömillä taivutus alkuperäisen määrän mukaan (`ohi`: "1 sipuli" + "2 sipulia" = "3 sipulia", tarvittaessa `shopPartitive`;
    muuten osat näkyvissä "1 + 1 …"). Määrättömät osat ("suolaa") eivät muuta summaa. Järjestys `sort` (`localeCompare(…, "fi")`).
    `renderShop()` jakaa ryhmät rastittamattomiin (`rest`) ja rastitettuihin (`got`, `shopDone`): ensin `rest`, sitten väliotsikko
    `<li class="shsub shgot">` (pieni harmaa `.lbl`-tyyli; `.first`, jos kaikki on rastitettu) ja `got`. Molemmat aakkosjärjestyksessä.
    **Osastot** (22.11.2026): ryhmän `aisle` = `shopAisle(clean)`: `AISLE_RULES` (järjestys spice → can → dairy → meat → dry → veg,
    ensimmäinen osuva regex pienaakkosiin, esim. "tomaattimurska" → can ennen veg, "kananmuna" → dairy ennen meat, "aurinkokuivattu"
    ei mausteisiin; ennen mausteita oma dry-sääntö kuivatuille hedelmille, esim. "kuivattuja karpaloita", 19.12.2026), muuten other. `rest` jaetaan `AISLES`-järjestyksessä otsikoiden `<li class="shsub shaisle">` alle (ensimmäinen
    ilman ylärajaa). Osaston otsikossa kuvake (`AISLES` = [avain, nimi, kuvake]). Kopioitu teksti: osaston nimi + ":" ja rivit. Uusi aines väärässä osastossa → lisää sana sääntöön.
  - **🔍** `shopTerm(clean)`: ensimmäinen vaihtoehto ennen " tai " (paitsi "mauste- tai suolakurkkua"), laatusanat pois, perusmuoto;
    "lehtisellerin varsi" → "lehtiselleri", "valkosipulinkynsi" → "valkosipuli". `shopUrl(term)`, `target="_blank"`.
  - **Yhteishyvä** `yhUrl(r)` = ensimmäinen `https://(www.)yhteishyva.fi/…`-osoite `source`-kentästä (`safeUrl`), muutettuna sovelluslinkiksi
    `https://yhteishyva.fi/app/reseptit/<nimi>/<id>` (Yhteishyvä Ruoka -sovelluksen jakolinkkien muoto, 15.11.2026: verkkomuoto avautui
    selaimeen, sovelluksessa on "Hanki ainekset" → S-ostoslista / S-kaupat), kortissa `c.yh`. **iOS:n rajoitus:** kotivalikkoon
    lisätystä keittokirjasta ulkoiset linkit avautuvat sovelluksen sisäiseen selaimeen, joka ei avaa toisia sovelluksia
    (universal link); Safarissa käytettynä napautus voi avata sovelluksen.
    `yhHtml(c, ci, compact)`: linkki `<a class="shyh" target="_blank" data-shyh="<kortin indeksi>">`; napautuksessa oletustoiminto
    avaa linkin ja `setTimeout`-viiveellä `shopToggle([...cardKeys(card), yhKey(it)], true)`. Merkintä `yhKey(it)` = `<meal_plan.id>:yh`
    (arvo = päivä) samassa `shopChecked`issä (siivoutuu rivin mukana). Lähetetyllä kortilla `.shyhdone`-rivi; ↺ Peru ja "Poista rastit"
    poistavat myös merkinnän. Osastoittain: `.shyhcard` + `.shyhrow` (`compact`, lähetetty `.shyh.sm.sent` "✓ Nimi ↗").
  - **Perusaineet** `pantryList` (= `plan_settings.pantry`, ladataan `loadPlan()`:ssa). `pantryNorm(sana)` = `shopStem` + "extra-/ekstra-neitsyt"-
    alku pois; `isPantry(clean, set)`: kaikki osat (`shopSegs`: jako " ja " / " tai " / "+", "avokado-"-tyyppiset alkuosat ohitetaan)
    ovat listalla (`shopNoun` = osan viimeinen sana laatusanojen jälkeen). Osalla `x.pantry`, rivillä ja Osastoittain-ryhmällä `pantry` (kaikki
    osat) → 🏠 (`.shpan`, inline-block, ettei yliviivaus osu). Paneeli `#shPantry` (`renderPantry(cards)`, `shopPanOpen`): chipit
    `data-pan-del` (indeksi), lomake `#shPanForm`/`#shPanIn` (`addPantry`: pienet kirjaimet, max 40 merkkiä, ei kaksoiskappaleita
    perusmuodon mukaan, max 100), ehdotukset `data-pan-add` = listan osat ilman määrää tai tl/rkl, yksiosaiset, ei perusaineita,
    ei "kuori/mehu/varsi/oksa/lehti/pala", max 12. Tallennus `savePantry` = `plan_settings.update({ pantry }).eq("id", 1)` (heti näkyviin,
    virheessä palautus + ilmoitus).
  - **Kopioi / Jaa** `shopState.text` (vain rastittamattomat; resepteittäin otsikkorivi "Nimi (su 15.11. päivällinen · 6 annosta)"):
    `navigator.clipboard.writeText` (varalla `execCommand("copy")`), `navigator.share` (nappi vain jos tuettu). "Poista rastit"
    (näkyy, kun jokin on rastitettu) kysyy vahvistuksen ja poistaa näkyvien rivien rastit koko perheeltä.
- **Syöntitilastot** (`statsView`, 1.12.2026): `#statsBtn` (`.plstats`, viikkosuunnitelman `#days`-listan alla) → `go("#/viikko/tilastot")`
  → `openStats()`: `renderStats()` heti (välimuisti `histRows`, ensimmäisellä kerralla "Ladataan…"), sitten `loadMealHistory()` = koko
  `meal_plan` (sarakkeet id, day, meal, recipe_id, leftover, title; `lt("day", tänään)`, `order(day, id)`) sivuittain `range(i, i + 999)`, kunnes
  sivu on vajaa (PostgRESTin 1000 rivin raja). Aikaväli `statsRange` "12" / "all" (`data-strange`, localStorage `kk_tilastot`). Ruudut `.sttiles`
  ja pylväslistat `barList` kuten kellarin tilastoissa (`countBy`); Eniten tehdyt -rivin reseptin nimi `.stlink` `data-gorecipe`; pääraaka-aine
  `proteinOf` (`P_NAME`, `P_ICON`); kuukausitaulukko `.sttabw` > `table.sttab` (`MONTHS_FI`; vain esiintyvät pääraaka-aineet sarakkeina);
  valmistusajat `.stlist.sttimes` (päivällinen, `prep_minutes`, ma–pe / la–su). Uudet = `added_on` ≥ max(aikavälin alku, `HISTORY_START`) ja
  valmistettu `added_on`-päivänä tai myöhemmin. `#stBack` → `back(weekHash(planWeek))`. Valmisruoat (9.12.2026): `rOf` löytää myös ne
  (`readyById`), eivät kuulu "eri reseptiä" -lukuun, Eniten tehdyissä `.rmtag`, kuukausitaulukossa sarake Valmisruoat (vain jos niitä on).
  **Mistä ateriat tulevat** `srcTable(rows, from)` ruutujen jälkeen: päivät max(aikavälin alku, `histRows[0].day`, `HISTORY_START`)…eilen, jokainen lounas ja
  päivällinen luokitellaan `srcOf(rivit)` (`SRC`: resepti > pakaste (9.12.2026: `freezer_id` ja ei valmisruoka) > tähteet > valmis > oma; ei rivejä =
  muualla), `table.sttab.stsrc` (osuudet %, viimeinen rivi `.sttot` = aterioiden määrä; tyhjät luokat piilossa). `loadMealHistory` hakee myös `freezer_id`.
- **Pakastin** (osio `pakastin`, 9.12.2026; oma JS-osio ennen "Käynnistys"): tila `freezer` (freezer_items, `fzQuery()` `loadAll()`issa;
  `refreshFreezer(force)`: pakastimen avaus aina, etusivu enintään 15 s välein `fzLoadedAt`, `visibilitychange`), `fzVer` (kasvaa muutoksessa →
  `fzMatches`-välimuisti), `fzKind` (rajaus laji / "pian"), `fzQ`, `fzMode` "laji" / "laatikko" (localStorage `kk_pakastin_nakyma`), `fzOutOpen`.
  Vakiot `FZ_KINDS` ([laji, nimi, kuvake]; `FZ_KIND`), `FZ_UNIT0` (oletusyksikkö lajeittain), `FZ_PORO` (poron osat), `FZ_DRAWERS` 7, `FZ_SOON_DAYS` 30,
  `FZ_KEEP_NAME` + `FZ_KEEP_KIND` → `fzKeep(laji, nimi)` = [kk, selite], `addMonths(iso, n)`. Apurit: `fzById`, `fzPut(rivi)`, `fzReserved(x)` (tulevat
  `meal_plan`-rivit, joilla `freezer_id` = x ja ei `thawed`issa = yhä pakastimessa), `fzHave(x)` = count + varatut, `fzActive()`, `fzMealsActive()`
  (Ruoat, count > 0), `fzPack` ("500 g", "1,2 kg", "2 annosta"), `fzAmount(x, n)` ("3 × 500 g"), `fzKg`, `fzMonth` ("11/2026"), `fzState(x)` (pian/yli
  `use_by`stä), `fzWorst(rivit)`, `fzPill` (`.dstate` d-odota / d-pian), `fzIcon`, `fzOrder` (use_by → frozen_on → nimi: käytä ensin), `fzRecipe`, `fzHay`,
  `fzRerender()`. **Ryhmät** (pakkauskohtainen malli): `fzGKey(x)` = laji + nimi (pienaakkosin, välit yhdeksi), `fzGroups(rivit)` → [{ key, kind, name,
  rows }] nimen mukaan, rivit `fzOrder`; `fzGroupOf(x)` (aktiiviset samat), `fzDrawersTxt` ("laatikot 2, 5"), `fzTotTxt` ("2,1 kg" / "4 pakkausta"),
  `fzPickTxt(picks)` ("520 g + 480 g"), `fzShowGroup(x)` (pakastin rajattuna nimeen: etusivun haku `data-fzgo` ja reseptin `data-gofz`).
  **Otto** `fzTake(x, n, { plan, mark })` = RPC `freezer_take` (n < 0 palautus; plan + mark kuittaa sulatusmuistutuksen) → paikallinen count ja
  `planItems`-rivin `thawed`. Lista `renderFreezer()`: `#fzFilt` (`.wfilt`, `data-fzk`, valitun napautus = kaikki), `#fzMode` (`data-fzmode`), `#fzSum`,
  ryhmät `.fzgrp` > `h3.fzh` (kuvake, nimi, `fzSummary` = "4 pakkausta · 2,1 kg · 8 annosta") > `.list.cols` > `fzCards(rivit)`: yhden rivin ryhmä
  `fzRow(x, noDrawer)` (`.item.card.fzrow`, `.fz-pian` / `.fz-yli` reunaviiva; `.fzopen` `data-fzopen` → muokkaus, `fzTakeBtn` = `.fztake` `data-fztake`
  → `fzTakeOne` + Kumoa, ilmoitus "jäljellä 3 pakkausta (1,5 kg)"), useampi `fzGroupCard(g, noDrawer)` (`.item.fzrow.fzg` > `.fzgh` (kuvake + `.fzgt`
  nimi, yhteensä, sama muistiinpano) + `ul.fzpks` > `li.fzpk` (`.fzopen` = `.fzpw` paino + `.fzpm` laatikko/päivä/varaus `.nw`-paloina + tila + oma
  muistiinpano `.fzpn`, ja −1)); `fzFrozenTxt(x)` = pakastettu vain ruoille ja ilman viimeistä käyttöpäivää. `.list.cols > .item.fzrow` `align-self: start`
  (iPadilla lyhyt kortti ei veny). Laatikoittain ryhmät laatikon sisällä (lajijärjestys, `fzKindIdx`), myös tyhjät `.fzempty` (ilman rajausta) ja
  "Laatikko ei tiedossa"; `#fzOut` Loppuneet = nimet, joilla ei ole yhtään pakettia (uusin rivi per nimi, max 20, `data-fzout`); rivin `data-fzrefill`
  asettaa `fzPrefill` (laji, nimi, yksikkö, laatikko, resepti, muistiinpano) → `#/pakastin/uusi/<laji>`. Ohje `data-hint="pakastin-otto"`.
  **Lomake** `openFreezerEditor(x, init)` (`init` = { kind, recipe_id, name, qty, unit, drawer, notes, fromRecipe }; `fzPrefill` yhdistetään uudelle;
  `fzInitFor(r)` = Ruoat, annosta = `ppm`), tila `fzEdit` = { id, kind, recipe_id, count, drawer, useTouched, frozenTouched, fromRecipe, batch }, `fzLast`
  (uuden oletukset istunnon ajan: laji, valittu yksikkö (myös kg), laatikko, muu kuin tämän päivän pakastuspäivä, muistiinpano), `FZ_LABEL` (poro, liha,
  kana, kala: pakastuspäivä oletuksena tyhjä, `fzFrozen0(laji)`; lajin vaihto vaihtaa oletuksen, jos päivää ei ole koskettu), `fzSnap`/`fzFormState()`
  (tallentamattomat muutokset kuten muissa lomakkeissa). Kentät: `#fzBatch` (`renderFzBatch()`, "Lisätty tällä kertaa (2): Poron sisäfilee 640 g, 580 g"),
  `#fzQtyLbl` (Paino, kun yksikkö g/kg), `#fz_unit` (g, kg, annosta, l, kpl, –; kg → grammoiksi tallennettaessa; g < 20 tai kg ≥ 50 → virheviesti),
  `#fz_useby` "Viimeinen käyttöpäivä" ennen `#fz_frozen`ia. `renderFzForm()`: `#fzKinds`
  (`data-fzkind`), `#fzCuts` (vain poro, `data-fzcut` = nimi), `#fzRecWrap` (vain Ruoat: `#fz_recipe` valmisruoat + reseptit, `renderFzRecipes()`),
  `#fzCount` (`data-fzc`), `#fzDrawers` (`data-fzd`, "?" = ei tiedossa), `fzAutoUse()` (käytä viimeistään = pakastettu + `fzKeep`, kunnes käyttäjä
  muuttaa: `useTouched`), `fzUseHint()` (pakkauksen päivä / ehdotus / ohje). `saveFreezer(next)`: "Tallenna ja seuraava" (`#fzNextBtn`, vain uudelle;
  silloin savebarin Peruuta piilossa) pitää lajin, nimen, reseptin, laatikon, yksikön, päivät ja muistiinpanon, tyhjentää painon (fokus `#fz_qty`) ja
  lisää paketin `fzEdit.batch`iin; lopullinen Tallenna kertoo koko sarjan ("Lisätty pakastimeen 3 pakkausta."). Poisto `#fzDelBtn` + Kumoa (insert samalla id:llä, `meal_plan.freezer_id`-viitteet palautetaan).
  **Reseptit** `fzMatches(r, f, pre, used)` = [{ line, need, sum, picks: [{ x, n }] }] yksi ainesriviä kohden (ei Ruoat-lajia, count > 0; välimuisti
  `fzCache`, paitsi kun `used` annetaan): `fzLineNeed(rivi, f)` (`shopParse`: g-rivi → { u: "g" }, määrä ilman yksikköä → { u: "kpl" }, muuten null) ja
  `fzPickLine(osumat, tarve, used)`: paketit yksiköiksi (`fzUnitAmt`), ensin pian vanhenevat (`fzState`) kunnes ≥ 90 % tarpeesta, sitten paketti, jonka
  koko on lähimpänä jäljellä olevaa (≥ 90 % siitä), muuten suurin ja jatketaan; ilman tunnettua tarvetta tai painoja 1 paketti. `used` (id → kpl)
  estää saman paketin kahdelle riville. `pre` = aterialle jo sulamaan otetut: rivi, johon jokin niistä osuu, ohitetaan. `fzShort(m)` = pakastimessa
  alle 90 % reseptin grammoista ("reseptissä 3 kg"). `fzMatchNames(m)`. Osuma: `fzTerms(x)` nimestä
  (välimuisti): lihan osa `FZ_CUTS` (sanan alkuosa omaksi ehdokseen, "lohifilee" → lohi + file; loppuosan eläin, "kylmäsavuporo" → savu + poro),
  eläin `FZ_SPECIES` ([nimen regex, rivin regex, reseptin tagi]; lajit poro ja kana lisäävät eläimen), muut sanat `fzWordRe` (`siStem`), `FZ_STOP`
  pois. `fzLineHit(x, rivi, r)`: kaikki ehdot täyttyvät (eläimen ehto myös reseptin tagista, esim. reseptin rivi "jauhelihaa" + tagi poro) ja
  vähintään yksi rivin tekstistä. `fzMealsOf(r)` (Ruoat, joiden `recipe_id` = r), `fzBoxHtml(r, f)` → `.frzbox` aineslistan alla (ruoat ryhminä;
  ainekset "tähän 520 g + 480 g · laatikot 2, 5 · pakastimessa yhteensä 2,1 kg"; `data-gofz` → `fzShowGroup`). Reseptisivun nappi `data-act="freeze"`.
  **Ehdotukset** `fzBoost(r)` ×1,3 (pian vanhenevat ×1,8) `suggScore`n lopussa, `fzSuggLine(r)` → `.pm.sfrz`.
  **Viikkosuunnitelma:** lisäyssivun `#paFrzWrap` > `#paFrz` (`renderPaFreezer()`: saman nimen rasiat yhtenä chippinä, määrä = summa, `data-fzadd` =
  ensin vanheneva rivi → `addFromFreezer(x, btn)`: `meal_plan`-rivi
  { title, recipe_id, leftover = resepti mutta ei valmisruoka, freezer_id } + `fzTake(x, 1)`; virheessä rivi poistetaan; Kumoa = `restorePlan` +
  `fzReturn`). Valmisruoat, joilla on vapaa pakaste, eivät näy valmisruokachipeissä (`renderPaReady`). Rivi `planItemHtml`: `.left.frz` "pakastimesta" +
  laatikko; etusivun kortissa "pakaste". Muokkaussivun poisto: `fzReturnable(ids)` (tulevat, ei sulamaan otetut) → `fzReturn(ids, -1)`, Kumoa ottaa
  uudelleen. **Sulatusmuistutus** `fzThawFor(it)` = `fzPlanAlloc()`: tulevat ateriat aikajärjestyksessä (päivä, ateria, sort) yhteisellä `used`illa,
  memo `fzAllocMemo` (allekirjoitus: `fzVer`, tänään, rivien tiedot, reseptin `updated_at`), jottei sama paketti näy kahdelle aterialle; `fzThawCalc(it,
  used)` = pakastimesta lisätty ateria itse (n = 0) tai reseptin `fzMatches(r, f, thawed, used)` → [{ name, picks }]. `fzThawHtml(päivä, withToday)` →
  `.thaw` (`.thh` "Ota sulamaan", rivi ainesta kohden `.thr` + `.thok` `data-thaw="<rivi>|<pakaste>:<n>,<pakaste>:<n>"` → `fzThawAct`: jokainen paketti
  `fzTake(x, n, { plan, mark: true })` + Kumoa kaikille) päivän kortissa muistiinpanon jälkeen (`dayHtml`, tänään ja tulevat) ja etusivun
  `#wkToday`n lopussa (tämä päivä + huominen). `PLAN_COLS` sisältää `freezer_id` ja `thawed` (`sameVal` vertaa taulukot JSONina).
  Ostoslista ohittaa `freezer_id`-rivit (`shopModel`, `shopDaysAvail`).
- **Menut:** lista avataan Viikonloppuherkkujen Menut-ruudusta (`menusHome()`: takaisin-nappi `#menusBack` "← Viikonloppuherkut",
  tai "← Etusivu", jos viikonloppuherkut on piilotettu). Menussa menukortti- ja viinilistasivut välilehtinä, alla menun reseptit.
- **Viinikellari** (osio `viinit`): vakiot `SHELVES` = 5, `SLOTS` = 3, `PLACE_RE` (paikka "h-p"); sama rajaus tietokannan check-ehdoissa.
  Tila `bottles` (wine_bottles), apurit `inCellar(viini?)` (status kaapissa, järjestys hylly/paikka), `tastings(viini)` (status juotu,
  uusin päivä ensin, päivätön loppuun), `takenPlaces()`, `freePlaces(paitsiPullo)`, `placeTxt`, `pullot(n)`, `eur`, `parsePrice`,
  `alkoUrl(nro)` = `https://www.alko.fi/tuotteet/<nro>/`, `WCOLOR` (ruudun värikaista viinin tyypin mukaan). `refreshCellar()`
  hakee viinit ja pullot taustalla, kun lista tai kaappikartta avataan.
  - **Lista** (`renderWines`): otsikkorivi `.whead` = h2 + `#cellarBtn` (`.cellarpill`, kuvake `<img class="cmapico" src="kellarikartta.svg">` 1,6em + "Kellarikartta 3/15", `#cellarSum`;
    aria-label kertoo paikat), haku, rajausrivi `#wineFilt` (`.chips.primary.scroll.wfilt`): `wineStatus` `data-wst` kaapissa (`inSet`) /
    juodut (nimi "Avatut", `openSet` = viinit, joilla on `juotu`-rivi; määrä `.n` vain valittuna, aria-labelissa aina), ostos (nimi "Ostoslista", ostoskärry, `buySet` = `to_buy`; määrä aina, 30.11.2026), valitun napautus → `"kaikki"` (oletus `"kaikki"`, nollautuu etusivun kortista avattaessa kuten `wineType` ja haku); erotin `.fsep`; tyyppiryhmät
    `data-wtype` = `WGROUPS`-avaimet (`[avain, nimi, wine_type-lista, väri?]`: punainen, valkoinen, rosé, kuohuvat = kuohuviini +
    jälkiruokaviini, muu), näkyvät vain olemassa olevat ja vain jos niitä on ≥ 2; `inGroup(w, ryhmä)`; merkki `.wdot` (`--c`, väri
    `WCOLOR`), valitussa nimi (yli 12 merkkiä → `.l2` kahdelle riville), valittu vieritetään näkyviin. `wineType` = ryhmän avain.
    Rivi `wineItem`: pikkukuva, nimi + vuosikerta, tuottaja · `.wdot.sm` tyyppi (`.nw` samalla rivillä) · alue (`shortRegion`: sulkuosa
    pois, haku `wineHay` käyttää koko aluetta), oikealla `.wside`: `.bcount` (`BOTTLE_ICO` + määrä) ja tähdet allekkain; alle 600 px `.wside` rivinä ja
    `.wside .stars` pystyssä (`writing-mode: vertical-rl; text-orientation: upright`, 0,8rem, täydet ylhäällä).
    **Järjestys** (käyttäjän päätös 13.11.2026: juontipäivän mukaan): uusin tapahtuma ensin = viinin pullojen uusin päivä:
    juontikerralla `opened_on || purchased_on`, kellarin pullolla `purchased_on || created_at`; pelkät päivättömät juontikerrat
    loppuun; viini ilman pulloja = viinin `created_at`. Tasatilanteessa uusin lisätty, sitten nimi.
  - **Viinin sivu** (`openWine` → `renderWine`, `curWineId`): arviot `.rating-box.card` > 2 × `.rrow` (grid: `.lbl` 92 px + arvo;
    `srcRatingHtml`: alun ★-merkit → `starsTxt(n)` samalla tyylillä kuin oma arvio, loput `.srest` harmaana; muu teksti sellaisenaan),
    lähderivillä `.vbadges` > `.vbadge`: `source_characterful` → "Luonteikas viini", `source_readiness` → `READY_ICON` + teksti,
    `source_value` → `VALUE_ICON` + teksti), tiedot (Hinta, Alko-linkki, Tarjoillaan `serveTemp(w)`, Lasi `glassOf(w)`, Ruokapari), "Kellarissa · 2 pulloa" (pullomerkki edessä)
    (rivit `bottleRow`: paikka, ostotiedot, 🍷 Avaa ja ⋯ muokkaus; "Näytä kartalla ›" → `#/viinit/kaappi/<id>`), "+ Lisää pulloja
    kellariin", "🍷 Juontihistoria" ja "+ Lisää juontikerta" (ilman pulloa, esim. ravintola).
    Juontihistoria `wineHistory(w)` = kaikkien saman `wineKey`:n (tuottaja + nimi, `normName`: välilyönnit ja kirjainkoko ohitetaan)
    viinien juontikerrat, järjestys `tSort` (juontipäivä, sen puuttuessa ostopäivä, uusin ensin; myös `tastings()`). `tastingRow(t, showV)`:
    `showV` = joukossa on eri vuosikerta kuin sivun viinillä → vuosikerta `.tv` ensimmäisen päivämäärän perässä (juontipäivä, sen
    puuttuessa ostopäivä). Rivillä `data-w` = juontikerran oma viini, joten muokkaus avautuu `#/viinit/<oma viini>/juotu/<id>`.
    Napit `data-wact` (yksi `#wineDetail`-käsittelijä).
  - **Kellarikartta** (`openCellar(korostus)`, `renderCellar`): `.cellar` > `.shelf` (otsikko "Hylly n" + 3 `.cslot`): täysi ruutu
    `.cslot.full` (min. 112 px; nimi enintään 3 riviä, pitkä sana > 11 merkkiä `longWord` → `.sn.lw` pienempi fontti; vuosikerta;
    värikaista `--wc` = `::before`; kuvallisella `.haspic` + `<img class="sbg">` = pikkukuva `opacity .3`, tekstille vaalea hehku
    `text-shadow`), tyhjä `.cslot.empty` (muokkaajalle "+"-nappi `data-place`, lukijalle div).
    **Huom. CSS-luokat ovat globaaleja:** `.slot` on Riittää-sivun rivi ja `.stepper` annosmäärän −/+ (pullomäärä käyttää samaa,
    arvo `.val.num`). Tarkista uutta luokkaa lisätessä, ettei nimi ole jo käytössä (`grep -n "\.nimi" keittokirja.html`).
    Korostus: viinin ruudut `.hl`, muut `.dim`. Alla "Ilman paikkaa" -viinit. Ruutu `cellarTile(w, b, cls)`; kaikilla ruuduilla
    `data-at="h-p"`, ohje `#cellarHint` ("Hylly 1 on ylin…") ja muokkaajalle raahausohje `#cellarDragHint` (`data-hint`, näkyy, jos kellarissa on pulloja).
  - **Siirto raahaamalla** (vain muokkaaja): raahattavat `[data-drag="<pullon id>"]` = täydet ruudut ja "Ilman paikkaa" -rivit
    (viinin ensimmäinen paikaton pullo). Oma tila `cdrag` (viikkosuunnitelman `drag` erikseen; yhteinen `dragJustEnded` estää
    pudotuksen jälkeisen klikkauksen), pitkä painallus 350 ms, liike > 10 px ennen sitä = vieritys, haamu `.cslot.dragghost`
    (rivistä rakennetaan ruutu `cellarTile`), kohde `.cslot.drop-ok`, automaattinen vieritys reunoilla, `touchmove` estetään
    raahauksen aikana. `moveBottle(pullo, "h-p")`: paikat vaihdetaan heti näkyviin, sitten RPC `move_bottle`; virheessä
    `loadBottles()` ja ilmoitus. Onnistuessa `toast` ("Paikat vaihdettu: A ↔ B").
  - **Tyhjä paikka** (`openWinePick`, `pickPlace`): viinin valinta korvaa valintasivun historiassa → pullolomake; "+ Uusi viini" →
    `#/uusi-viini` (korvaa) ja `pendingPlace` → `openWineEditor(null, true)` ottaa sen `newWinePlace`:ksi → tallennuksen jälkeen
    pullolomake samaan paikkaan (korvaa). Näin tallennuksen jälkeinen takaisin vie kaappikarttaan.
  - **Uusi viini** (ei tyhjästä paikasta): tallennus → `go(viinin sivu, replace)` + `bottleAfterNew = id` + `go(…/pullot/uusi)`, jolloin
    pullolomakkeen yläpuolella `#bNewWrap` (`.bnew`): `#bSkipBtn` Ohita = `back()` viinin sivulle, `#bElseBtn` 🍷 Juotu muualla =
    `go(…/juotu/uusi, replace)`. Takaisin-ele kummastakin → viinin sivu → lista. Suoraan avattuna (`bottleAfterNew` tyhjä) ei ohitusriviä.
  - **Pullolomake** (`openBottleForm(viini, pullo?, paikka?)`, tila `bState`): uusille määrä −/+ (1–24) ja jokaiselle paikka
    (`<select>`: vapaat paikat + "Ei paikkaa", ehdotuksena seuraavat vapaat), ostopäivä (tänään), hinta/pullo (viinin hinta), ostopaikka
    ("Alko"). Muokkauksessa yksi paikka + "Poista pullo kellarista" (ei juontikertaa, esim. lahja). Varattu paikka (`23505`) → ilmoitus.
  - **Avaa pullo / juontikerta** (`openTasting(viini, pullo, "avaa"|"uusi"|"muokkaa")`, `tState`, tähdet `tStars`): Juontipäivä (tänään),
    muokkauksessa myös Ostopäivä (`t_buy`, `#t_buyWrap`), tilaisuus, tähdet, muistiinpanot. Avaus = update `status: "juotu"`, paikka null, ehto `status = kaapissa` (ei kahta avausta).
    Tallennuksen jälkeen `syncWineRating(viini)`: viinin `own_rating` = uusimman tähdillä arvioidun juontikerran tähdet.
  - **Viinilomake:** kentät kuten ennen + Alkon tuotenumero (`w_alko`, 3–8 numeroa); Juotu- ja Missä-kentät poistettu (→ juontihistoria).
    Arvio lähteestä -osiossa Hinta-laatusuhde (`w_src_value`, valinta: – / Löytö / Edullinen ostos / Laatu vastaa hintaa / Kallis)
    ja Juotavuus (`w_src_ready`), alla ruutu Luonteikas viini (`w_src_char`). Haku (`wineHay`) löytää myös hinta-laatusuhteen,
    juotavuuden ja sanan "luonteikas".
    Viinin poisto poistaa myös pullot ja juontihistorian (FK on delete cascade; vahvistus kertoo sen).
    **Versio 2 (30.11.2026):** juomaikkuna `w_dfrom` / `w_dto` (vuodet 1900–2100, alku ≤ loppu), ruoat chipeinä `#w_foods` (`wineFoods`-Set,
    `renderFoodChips()`, `data-food`) ja ruutu `w_buy` (ostoslista). Kaikki mukana `wineFormState`issa.
  - **Viinikellari 2 – yhteiset apurit** (oma lohko `wineTitle`:n jälkeen):
    - Juomaikkuna: `drinkState(w, vuosi?)` → `odota` / `nyt` / `pian` (vuosi ≥ `drink_to`) / `yli` (vuosi > `drink_to`) / null; `DSTATE` (tekstit),
      `dCls(s)` (`d-nyt` / `d-odota` / `d-pian`, yli = pian), `soonState`, `drinkRange(w)` ("2024–2032"), `dPill(s, teksti?)` = `.dstate` + `.dd`-piste
      (värit `--d-nyt/--d-odota/--d-pian`, tumma tila omat). `soonBottles()` = kellarin pullot, joiden viini on pian/yli (myös säästetyt).
    - Säästetty: `wine_bottles.saved_for`, `savedYear(b)` (ensimmäinen nelinumeroinen vuosi). `bottleRow` → `.svline` (`.svd` + `.svwarn`),
      `.brow:has(.svline)` rivittyy. Pullolomakkeen `#bSavedWrap` piiloon, kun määrä > 1 (`renderBottlePlaces`); tallennus `saved_for` vain yhdelle.
      Avaus (`tastingForm`, tila avaa) asettaa `saved_for: null`, `openTasting` esitäyttää tilaisuuden juhlalla.
    - Ruoka ja viini: `WFOODS` = [tagi, nimi, kuvake] (sama sanasto kuin reseptien tagit ja tietokannan check), `WFOOD_NAME`, `WFOOD_ICON`,
      `foodLabel`. `recipeFoods(r)` = reseptin WFOODS-tagit; `wineableRecipe(r)` = viinit näkyvät, ei vauvan oma ruoka, ei `NO_WINE`-tagia
      (kastike, marinadi, lisuke, sose, sormiruoka, leivonta), vähintään yksi ruokatagi. `pairScore(r, w)`: jos reseptillä on `PROTEINS`-tagi (nauta, lammas,
      poro, kana, kala, katkarapu), viinin pitää osua johonkin niistä (muuten 0); pisteet = proteiiniosumat × 3 + muut osumat. `PAIR_HINT`/`pairHint(r)` =
      viinityyppi ensimmäisen osuvan tagin mukaan (makeat → kala → katkarapu → kana → poro → lammas → nauta → pizza → pata → sienet → pasta → kasvis).
      `cellarPicks(r, max)` = viinit, joilla säästämätön pullo kellarissa, tila ei `odota`, piste > 0; järjestys pian/yli → piste → `drink_to` → nimi.
      `drunkWith(r)` = juontikerrat, joiden `recipe_id` = r. `recipeWineHtml(r)` (reseptisivu), `pickRow(p)` (`.wpick`, `data-gowine`),
      `recipesForWine(w, 5)` (viinin sivun "Ruoaksi keittokirjasta", `data-gorecipe`, Top-reseptit tasapisteissä ensin).
    - Juontikerran ruoka: `#t_recipe` (`#t_recWrap`, piilossa jos reseptejä ei näy), `plannedFor(päivä)` = suunnitelman reseptit päivä, −1, +1,
      `renderTRecipe(arvo?)` (optgroupit "Viikkosuunnitelmasta" ja "Kaikki reseptit", ei vauvan omia ruokia), `tRecTouched` (käyttäjän valinta
      pysyy päivää vaihdettaessa; muuten valitaan juontipäivän päivällinen tai lounas). Näkymätön tallennettu resepti säilyy omana vaihtoehtonaan.
      `tastingRow` näyttää ruoan `.trec`-linkkinä (`data-gorecipe`, käsitellään ennen `data-wact`:ia, joten rivin napautus muualta avaa muokkauksen).
    - Ostoslista: `wineStatus = "ostos"` (rajausnappi `data-wst="ostos"`, `buySet`), järjestys nimen mukaan, rivillä Alko-numero ja hinta (`wineItem`).
      `renderWineBuy(shown)` täyttää `#wineBuy` (kortti, `data-wbuy` copy/share, teksti `buyText` = `buyLine(w)`-rivit) ja `#wineSug`
      (`rebuySuggestions()`: oma arvio ≥ 4, `wineKey` ei listalla eikä mikään vuosikerta kellarissa, uusin vuosikerta, max 8; `data-addbuy`).
      `setToBuy(ids, arvo)` = `wines.update({ to_buy }).in("id", ids)` + paikallinen tila. Pullolomakkeen uusi pullo → saman `wineKey`:n
      `to_buy`-viinit pois listalta. Viinin sivun nappi `data-wact="buy"`.
    - Listarivi `wineItem`: kellarin viineillä `.m.dw` = `dPill` + vuodet + säästetyt ("säästetään" / "1 säästetty"); ostoslistalla Alko + hinta.
      Kellarikartan ruutu `cellarTile`: `.dmark` (piste, `.cslot.full > .dmark`, koska `.cslot.full > span` on `position: relative`) ja `.svt` (lahja),
      aria-labelissa tila ja säästö. `#cellarLegend` (`.dleg`) näyttää vain esiintyvät tilat.
    - Tilastot `cellarStatsHtml()` → `#cellarStats` (`.wstats`) `renderCellar`in lopussa: `.sttiles` (2 saraketta, ≥ 600 px 4), `barList(rivit)` =
      `.stlist`-grid (nimi, `.stbar` leveys % suurimmasta, luku `.sn2`; juomaikkunoilla tilaväri `--dc`), `countBy(lista, avainFn)`. Arvo = pullon
      `price`, sen puuttuessa viinin `price` (euroina ilman senttejä). Rypäleet: sulkuosat pois, jako pilkulla / "ja".
    - Tarjoilu (1.1.2027): tila `glasses` (`glassQuery()`, ladataan `loadAll()`:ssa), lomakkeen `w_smin` / `w_smax` (0–25 °C, alku ≤ loppu) ja
      `w_glass` (valikko `glasses`ista). Jos laseja ei saatu ladattua, tallennus ei koske `glass_id`:hen.
    - Haku `wineHay` löytää myös kellarin viinin tilan ("juo nyt", "odota", "juo pian"), ruokien ja lasin nimet, "ostoslista" ja "säästetään <juhla>".
- Napautettavat chipit ovat vähintään 44 px korkeita (sormelle sopiva koko).
- **Gridit `minmax(0, 1fr)`** (`.list`, `.days`): ilman sitä `white-space: nowrap` -teksti (esim. tiivistetyn menneen päivän
  ruokalista `.dsum`) levensi sarakkeen ja koko sivun yli näytön (korjattu 22.11.2026, näkyi sunnuntaisin). Uudessa gridissä samoin.
- Käyttäjän syöte escapetaan aina `esc()`-funktiolla ennen `innerHTML`:ää. URLit `safeUrl()`-funktiolla.

## Tietokanta (Supabase)

Kaikissa julkisissa tauluissa on RLS. Säännöt `to authenticated`:
- **select** ehdolla `(select private.is_family())` – kaikki perheen jäsenet näkevät. Poikkeukset (osioiden näkyvyys):
  `wines`, `wine_bottles`, `wine_glasses` = `can_see('viinit')`; `menus`, `menu_pages` = `can_see('menut')`; `recipes` = is_family ja (ei kategoriatagia TAI
  `tags && my_visible_cats()` TAI menu:-tagi ja `can_see('menut')`); `meal_plan`, `meal_plan_notes`, `plan_settings`, `shop_checks` = `can_see('viikko')`;
  `freezer_items` = `can_see('pakastin')` (9.12.2026); `plants`, `plant_events`, `plant_trips` = `can_see('kasvit')` (13.12.2026, ks. KASVIT.md).
  Storage: `viinit/`-kuvat vain `can_see('viinit')`, `kasvit/`-kuvat vain `can_see('kasvit')`.
- **insert/update/delete** ehdolla `(select private.can_edit())` – vain muokkausoikeus tai admin.
  **Poikkeus:** `shop_checks` (ostoslistan rastit) kirjoitus myös ehdolla `can_see('viikko')`, eli lukijakin saa rastittaa (käyttäjän päätös 17.11.2026).
  Samoin `plant_events` (kasvien hoitoloki): insert ja delete myös ehdolla `can_see('kasvit')` ja kind ∈ kastelu, lannoitus, kostea (koko perhe merkitsee
  kastelut, käyttäjän päätös 13.12.2026).

**Uudelle taululle samat neljä policya (lukeminen is_family, kirjoitus can_edit) + `revoke all ... from anon`.**
Jos taulu kuuluu johonkin osioon, lukusäännöksi `can_see('<osio>')`. Uusi osio: lisää se check-rajoitteeseen, sarakkeen oletukseen ja `SECTIONS`-listaan; reseptikategoria myös `my_visible_cats()`-funktioon
ja `recipes`-lukusäännön kategorialistaan (kuten grilli 30.11.2026, migraatio `grilli_section`).

**Storage:** yksityinen bucket `recipe-images` (vain `image/jpeg`, max 5 Mt). `storage.objects`-säännöt samalla
mallilla: select `is_family()`, insert/update/delete `can_edit()` (ehtona `bucket_id = 'recipe-images'`).
Reseptit `<uuid>.jpg` (1200×1200) ja `<uuid>-pk.jpg` (240×240), viinit kansiossa `viinit/` pystykuvina (800×1200 ja 240×360;
ennen 12.11.2026 lisätyt neliöinä). Sivu hakee allekirjoitetut osoitteet
(`createSignedUrls`, voimassa 7 vrk) kaikille kuville kerralla `loadAll()`:ssa (`signImages()`).
Ilmaistasossa 1 Gt tilaa ja 5 Gt siirtoa kuukaudessa riittävät tuhansille kuville.

| Taulu | Sarakkeet |
|---|---|
| `recipes` | id, title, description, servings, prep_minutes, ingredients (jsonb, lista tekstirivejä), instructions (jsonb, lista vaiheita), tags (text[]), source, image_path (Storage-polku, esim. `<uuid>.jpg`), image_url (vanha ulkoinen osoite, ei enää lomakkeessa), notes, baby_notes (vauvaohjeen yhteenveto, näkyy vain `…/vauva`-näkymässä), baby_marks (jsonb, vauvan rivikohtaiset merkinnät `{"ing":[{"l":ainesrivin teksti,"k":"pois"\|"jalkeen"\|"muu","t":lisäteksti}],"step":[{"l":vaiheen teksti,"t":ohje}]}`, check: objekti, enintään 20 000 merkkiä), step_ings (jsonb, vaiheiden ainekset kokkaustilaan `[{"s":vaiheen teksti,"i":[{"l":ainesrivin teksti,"q":osuus?}]}]`, tyhjä `i` = vaiheessa ei aineksia, vaihe puuttuu = automaattinen tunnistus; check: taulukko, enintään 40 000 merkkiä; 1.12.2026), served_with (uuid[], oletus `{}`, enintään 10: tämän kanssa tarjottavien reseptien id:t, merkitään pääruoalle; ei viiteavainta, sivu ohittaa puuttuvat; 1.1.2027), added_on (date, lisäyspäivä, oletus current_date), sort_order (oma järjestys, uusi = max+1 triggerillä `recipes_default_sort`), created_by, created_at, updated_at |
| `menus` | id, name (uniikki, = reseptien `menu:`-tagin nimi), subtitle, description, sort |
| `menu_pages` | id, menu_id, kind (`menu`/`viinilista`/`muu`), title, html, width, height, sort |
| `meal_plan` | id, day (date), meal (`lounas`/`paivallinen`), sort (järjestys aterian sisällä), title (reseptin nimi tallennushetkellä tai vapaa teksti), recipe_id (null = vapaa teksti; FK recipes, on delete set null), servings (vain alkuperäisellä reseptirivillä), leftover (bool, tähteet), leftover_of (alkuperäinen rivi; FK, on delete set null), freezer_id (ateria pakastimesta: varattu lisättäessä; FK freezer_items, on delete set null, osittainen indeksi; 9.12.2026), thawed (uuid[], pakasteet jotka on otettu sulamaan tätä ateriaa varten = sulatusmuistutus kuitattu; enintään 20), sides (uuid[], oletus `{}`, enintään 10: lisukkeiden reseptien id:t alkuperäisellä ruokarivillä, annokset = rivin servings; ei viiteavainta; 1.1.2027), created_by, created_at, updated_at (trigger `touch_updated_at`) |
| `meal_plan_notes` | day (date, pääavain), note (1–300 merkkiä), updated_at |
| `plants`, `plant_events`, `plant_trips` | kasvit, niiden hoitoloki ja lomat (13.12.2026) – sarakkeet, kastelulogiikka, ennuste ja RPC `plant_status(p_today)`: ks. `KASVIT.md` |
| `home_settings` | Koti-sovelluksen asetukset, yksi rivi: sään kotipaikkakunta ja koordinaatit noin 1 km:n tarkkuudella sekä `extra_places` (sääkortin muut paikkakunnat, 15.12.2026) (14.12.2026; luku `is_family`, päivitys `can_edit`) – ks. `KOTI.md` |
| `home_digest` | Kodin tekoälykoonti osina (15.12.2026; kind, day, sort, sections, body; luku vain jos kaikki osan osiot näkyvät, kirjoitus vain `private.koti_digest_save`) – ks. `KOTI.md` |
| `push_subs` | kasvien push-ilmoitusten laitetilaukset (14.12.2026; RLS ilman sääntöjä, vain RPC:t ja Edge Function) – ks. `KASVIT.md` → Muistutukset |
| `plan_settings` | id (aina 1, yksi rivi), portions_per_meal (numeric, oletus 2: perhe syö aterialla noin näin monta annosta), pantry (text[], perusaineet perusmuodossa, ostoslistalla valmiiksi rastitettuina; check enintään 100) |
| `freezer_items` | id, kind (`poro`/`liha`/`kana`/`kala`/`ruoka`/`marjat`/`leipa`/`muu`), name (1–80 merkkiä), recipe_id (pakastetun ruoan resepti tai valmisruoka; FK recipes, on delete set null, indeksi), count (pakkauksia jäljellä 0–999, oletus 1; rivi = yleensä yksi paketti; 0 = loppunut, rivi säilyy), pack_qty + pack_unit (paketin paino tai koko, `g`/`annos`/`l`/`kpl`, kg tallennetaan grammoina; molemmat tai ei kumpaakaan), drawer (laatikko 1–7, 1 = ylin), frozen_on, use_by (viimeinen käyttöpäivä, pakkauksesta tai ehdotettu; ≥ frozen_on), notes (≤ 300), created_by, created_at, updated_at (trigger `touch_updated_at`). 9.12.2026 |
| `shop_checks` | key (pääavain `<meal_plan.id>:<rivin tunniste>` tai `…:yh`; check: muoto ja alku = plan_id), plan_id (FK meal_plan, on delete cascade, indeksi), val (rastituspäivä `YYYY-MM-DD` tai `0` = perusaineen oletusrasti poistettu; check), updated_at (trigger `touch_updated_at`) |
| `wines` | id, name, producer, vintage, wine_type (`punainen`/`valkoinen`/`rosé`/`kuohuviini`/`jälkiruokaviini`/`muu`), grapes, region, country, price, alko_id (Alkon tuotenumero, 3–8 numeroa), source_rating (teksti, esim. "92/100"), source_name, source_url, source_characterful (bool, Viinilehden "Luonteikas viini"), source_value (Viinilehden hinta-laatusuhde: `Löytö`/`Edullinen ostos`/`Laatu vastaa hintaa`/`Kallis`, check), source_readiness (Viinilehden juotavuus: `Valmis juotavaksi`/`Valmis, mutta kehittyy`/`Kehittyy varastoinnin myötä`, max 60 merkkiä), own_rating (1–5), own_notes, description, food_pairing, drink_from + drink_to (juomaikkuna vuosina, smallint, 1900–2100, alku ≤ loppu, 30.11.2026), food_tags (text[], oletus `{}`, check ⊆ nauta, lammas, poro, kana, kala, katkarapu, kasvis, pasta, pizza, pata, sienet, grilli, makeat), to_buy (bool, oletus false: viinien ostoslistalla), glass_id (paras lasi; FK wine_glasses, on delete set null, indeksi), serve_min + serve_max (tarjoilulämpötila °C, smallint 0–25, alku ≤ loppu; migraatio `wine_glasses_serving` 1.1.2027), image_path (esim. `viinit/<uuid>.jpg`), image_url (vanha, ei lomakkeessa), created_at, updated_at. (drunk_on ja occasion poistettu 11/2026 → wine_bottles.) |
| `wine_bottles` | id, wine_id (FK wines, on delete cascade), status (`kaapissa` = pullo kaapissa / `juotu` = juontikerta), shelf (1–5) + slot (1–3) (molemmat tai ei kumpaakaan; vain kaapissa; yksilöllinen paikka kaapissa olevilla: osittainen indeksi `wine_bottles_place_uniq`), purchased_on, purchase_place, price (per pullo), opened_on (juontipäivä, voi puuttua), occasion, rating (1–5), notes, saved_for (säästetään: juhla tai vuosi, 1–80 merkkiä, null = ei säästetty; 30.11.2026), recipe_id (juontikerran ruoka; FK recipes, on delete set null, indeksi), created_by, created_at, updated_at (trigger `touch_updated_at`) |
| `wine_glasses` | id, name (uniikki, 1–80 merkkiä), note (esim. "yleislasi", näkyy suluissa lasin perässä, enintään 120 merkkiä), sort, created_at. Käyttäjän viinilasit; uusi lasi lisätään SQL:llä (ei lomaketta), sen jälkeen käy läpi, mille viineille se on parempi |

Yksityinen skeema `private` (ei API:ssa):
- `family_members(email, is_admin, can_edit, hidden_sections text[], added_at)` – pääsylista. Vain listalla olevat sähköpostit näkevät datan.
  `hidden_sections` ⊆ {arkiruoka, viikonloppuherkut, grilli, vauvanruoat, menut, viinit, viikko, pakastin, kasvit} (check-rajoite), oletus = kaikki yhdeksän
  (uusi jäsen `admin_add_member`-funktiolla ei näe mitään; `on conflict` ei muuta näkyvyyttä).
  `can_edit` oletus `false` (vain luku). Admin saa muokata `can_edit`-arvosta riippumatta.
- `is_family()`, `is_admin()`, `can_edit()` (= is_admin or can_edit) – security definer -apufunktiot RLS:ää varten.
- `my_hidden()` (adminilla `{}`), `can_see(osio)` (= is_family ja osio ei piilossa), `my_visible_cats()` (arkiruoka, viikonloppuherkut, grilli, vauvanruoat miinus piilotetut) – näkyvyys-RLS:ää varten.
- `touch_updated_at()` – trigger. `recipes_default_sort()` – trigger (security definer): uuden reseptin `sort_order` = max + 1.

RPC-funktiot (public, security definer):
- `am_i_admin()`, `can_i_edit()`, `my_hidden_sections()` – kirjautuneen omat oikeudet ja piilotetut osiot.
- `set_recipe_order(p_ids uuid[], p_pos int[])` – security invoker (RLS), tarkistaa `can_edit()`; päivittää `sort_order`-arvot.
- `recipe_meal_stats(p_today date)` – security invoker (meal_plan-RLS: `can_see('viikko')`), palauttaa reseptikohtaisesti `recipe_id`,
  `last_day` (viimeisin päivä ennen `p_today`, myös tähteet) ja `times` (rivit ilman tähteitä), myös lisukkeina syödyille (`sides`, 1.1.2027). Reseptisivun Viimeksi syöty (30.11.2026).
- `freezer_take(p_id uuid, p_n int, p_plan uuid = null, p_mark boolean = null)` – security invoker, tarkistaa `can_edit()`; vähentää pakasteen
  `count`ia p_n:llä (negatiivinen = palautus, rajat 0–999) ja palauttaa uuden määrän; p_plan + p_mark lisää (true) tai poistaa (false) pakasteen
  aterian `thawed`-listasta (sulatusmuistutuksen kuittaus samassa kutsussa). Migraatio `freezer` (9.12.2026).
- `plant_status(p_today date)` – security invoker; kasvien kastelu- ja lannoitustila päivänä (kasvit.html ja keittokirjan Kasvit-kortti; ks. KASVIT.md).
- Kasvien muistutukset: `push_subscribe`, `push_get`, `push_settings`, `push_unsubscribe`, `kasvit_vapid`, `kasvit_cal_token`, `kasvit_cal_reset`
  (admin) ja vain service_role: `kasvit_server`, `kasvit_set_vapid`, `kasvit_push_targets` (14.12.2026, ks. KASVIT.md). pg_net on skeemassa `extensions`.
- `move_bottle(p_id uuid, p_shelf int, p_slot int)` – security invoker, tarkistaa `can_edit()`; siirtää kaapissa olevan pullon
  paikkaan (null = ei paikkaa). Jos paikassa on toinen pullo, paikat vaihtuvat yhdessä transaktiossa (toinen ensin ilman paikkaa,
  koska paikan yksilöllisyysindeksi tarkistetaan heti). Paikaton pullo varattuun paikkaan → toinen jää ilman paikkaa.
- Vain admin (tarkistavat `is_admin()`:n itse): `admin_list_users()` (palauttaa myös `can_edit`, adminilla aina true, ja
  `hidden_sections`), `admin_set_hidden(p_email, p_hidden text[])` (ei adminille: "Admin näkee aina kaiken"),
  `admin_add_member(p_email, p_admin = false, p_can_edit = false)` (ei omia admin-oikeuksia pois),
  `admin_set_editor(p_email, p_can_edit)`, `admin_remove_member(p_email)` (ei omaa),
  `admin_set_admin(p_email, p_admin)` (ei omia oikeuksia pois; adminiksi tehty saa `can_edit = true`, joka jää voimaan
  admin-oikeuden poistuessa).
- `backup_family_members()` – pääsylista (myös `hidden_sections`) varmuuskopiota varten. Vain `service_role` (salainen avain) voi kutsua.
- Advisorin varoitus "authenticated security definer function executable" näistä on tarkoituksellinen.
- RLS-testaus SQL:llä: `do $$ … insert testijäsen; set_config('request.jwt.claims', …); set local role authenticated;
  … raise exception 'TULOS …' $$` – lopun virhe peruu kaiken, ja tulos näkyy virheviestissä.

Rekisteröityminen on avoin, mutta ilman pääsylistaa tunnus ei näe mitään. Auth-asetuksissa Site URL ja
Redirect URL = sivun osoite.

**Sähköpostivahvistus pidetään aina päällä** (Supabasen hallintapaneeli → Authentication → Sign In / Providers → Email →
"Confirm email"; tarkistettu 11.12.2026: jokaiselle tunnukselle on lähtenyt vahvistusviesti). RLS tunnistaa jäsenen pelkästä
JWT:n sähköpostiosoitteesta (`is_family()`, `can_edit()`, `is_admin()`), joten ilman vahvistusta kuka tahansa voisi rekisteröityä
pääsylistalla olevalla osoitteella, jolla ei vielä ole tunnusta (uusi jäsen ennen omaa rekisteröitymistään), ja nähdä datan heti.
Jos uuden jäsenen vahvistusviesti ei tule perille, **älä ehdota asetuksen poistamista**: tarkista roskaposti tai lähetä viesti uudelleen.

## Tagisäännöt (recipes.tags)

- **Kategoria (yksi):** `arkiruoka`, `viikonloppuherkut`, `grilli` tai `vauvanruoat`
- **Myös grilliin:** `grilli` voi olla toisena kategoriana arki- tai viikonloppukategorian lisäksi (lomakkeen ruutu "Näytä myös grillissä"
  `f_grill`, `grillCross()`; piilossa, jos kategoria on grilli, vauvan ruoat tai ei kategoriaa, ja jos grilli on käyttäjältä piilotettu,
  arvo säilyy). Omalla grillireseptillä voi olla lisäksi `vauvanruoat`. Grillin päärajaukset: `top`, `uusi`, Liha = `nauta`|`lammas`|`poro`,
  `kana`, Kala = `kala`|`katkarapu`, `kasvis`, `lisuke`, Marinadit ja kastikkeet = `marinadi`|`kastike`.
- **Myös vauvalle:** `vauvanruoat` voi olla toisena kategoriana pääkategorian lisäksi. Resepti näkyy molemmissa listoissa;
  `catOf()` palauttaa ensimmäisen `CATS`-järjestyksessä, joten pääkategoria voittaa (takaisin-nappi, lomake). Lomakkeessa ruutu
  "🍼 Näytä myös vauvan ruoissa" (`f_baby`, piilossa jos kategoria on jo vauvan ruoat).
  **Vauvalisäykset näkyvät vain vauvan ruoista avattuna** (käyttäjän toive 11/2026): vauvaohje on omassa sarakkeessa
  `baby_notes` (EI `notes`-kentässä, EI ohjeen vaiheissa). Vauvalistan rivi avaa `#/resepti/<id>/vauva` → `detailBaby`
  → laatikko "🍼 Vauvalle" (`.babybox`) heti metarivin alle; takaisin-nappi → vauvan ruoat. Muualta avattuna resepti on
  ennallaan (ei vauvaohjetta, ei vauvamerkkiä).
  **Vauvan merkinnät `baby_marks`** (29.11.2026): jokainen poikkeama merkitään sille riville, jota se koskee: aines `k` = `pois`
  (jätetään vauvalta pois; `t` esim. "jätä pois koko kastikkeesta (kerää nitraattia)"), `jalkeen` (lisätään vasta, kun vauvan annos on
  otettu sivuun) tai `muu` (`t` pakollinen, esim. "Käytä pelkkää vettä (ei lientä)"); vaihe `t` = mitä vauvan kohdalla tehdään tässä
  vaiheessa ("Ota vauvan annos sivuun ennen suolaa."). Merkitse myös jokainen vaihe, jossa pois jätetty aines mainitaan ("Ilman
  selleriä."). `l` = rivin teksti täsmälleen (SQL:ssä `ingredients->>idx` / `instructions->>idx`, ei käsin kirjoitettuna). `baby_notes`
  = 1–2 virkkeen yhteenveto. Sivulla: `babyMarks(r)` → { ing, step (Map teksti → merkintä), all, used }, `bmBadge(m)` (`.bmk`,
  `BM_KIND`), aines `li.bm.bm-<k>` > `.bmtxt` + merkki, vaihe `li.bm` > `.bstep` ennen tekstiä; muuttuneen rivin merkintä (ei osumaa)
  listataan vauvalaatikossa "Merkinnät, joiden rivi on muuttunut". Värit `--baby` / `--babybg` (tumma tila omat).
  Alle 1-vuotiaalle EI: suola (ei myöskään suolattu keitinvesi), sokeri, liemikuutiot/fondit, hunaja, chili, alkoholi,
  makkarat/pekoni/kinkku, feta/oliivit/kaprikset/soija/parmesaani, maksa. **Nitraattia keräävät kasvikset** (Ruokaviraston
  turvallisen käytön ohjeet 2025): pinaatti, nokkonen, punajuuri, lehtisalaatit ja rucola, kiinankaali, lehtikaali, kyssäkaali,
  kurpitsat (paitsi kesäkurpitsa), retiisi, **varsiselleri** (myös "lehtisellerin varsi"), fenkoli, **tuoreet yrtit** ja idut,
  juuresten naatit. Lisäksi ei: öljysiemenet (pellava, chia ym.) ja kokonaiset pähkinät, riisijuoma, kaakao, kassiakaneli,
  merilevä; varhaisperunaa ei kiinteiden aloitusvaiheessa. Kala: kasvatettu kala rajoituksetta, luonnonkaloilla (hauki, kuha,
  Itämeren lohi ym.) lapsille käyttörajoituksia. Jauheliha ja siipikarja aina läpikypsiksi; vauvan pala myös kokolihasta
  (esim. kare) läpikypsäksi. Vauvaohje kertoo konkreettisesti, missä vaiheessa annos otetaan sivuun tai mitä jätetään pois
  (jos maustettua ei voi erottaa, esim. laatikko tai pyörykkämassa: jätä suola pois kokonaan ja suolaa aikuisten annokset).
- **Top-lista:** `top`
- **Valmisruoka:** `valmisruoka` + pääraaka-aine `kala` / `kana` / `liha` / `kasvis` (tai ei mitään = muu), ei kategoriaa, ei aineksia eikä ohjetta.
  Vain viikkosuunnitelmaa ja tilastoja varten (ks. Valmisruoat). `liha`-tagia käytetään vain valmisruoissa (resepteissä nauta / lammas).
- **Uusi (ei vielä kokeiltu):** `uusi`. **Kun Claude lisää reseptin, siihen tulee `uusi`-tagi**, ellei käyttäjä kerro jo tehneensä sitä.
- **Menu:** `menu:<Menun nimi>` (iso alkukirjain säilyy, sama kuin `menus.name`)
- **Päärajaukset:** arki = valintasivun ryhmät (`GRID`): `top`, `uusi`, `kana`, Liha = `nauta`|`lammas`, `poro`, Kala = `kala`|`katkarapu`,
  `kasvis`, Keitot = `keitto`, Pastat = `pasta`, `lisuke`, `kastike`, Leivonta = `leivonta` (leivät ja leivonnaiset, 19.12.2026); viikonloppu = valintasivun ryhmät: `top`, `uusi`,
  `alkuruoka`, `illallinen`, `makeat`, `poro`, Liha = `nauta`|`lammas`, Kala = `kala`|`katkarapu`, `kasvis`, Pastat = `pasta`, `lisuke`,
  Menut = `menu:`-tagi (viimeisenä);
  vauvan ruoat = `top`, `uusi`, `sose`, `sormiruoka`; grilli ks. edellä. `top` ja `uusi` näkyvät aina, myös tyhjinä
- **Muut tagit** pienillä kirjaimilla: esim. `kala`, `keitto`, `uuniruoka`, `pasta`, `poro`, `feta`, `linssi`, `marjat`, `peruna`,
  `kastike`, `marinadi`, `katkarapu`, `pizza`, `lammas`, `papu`, `helppo`, `sienet`; vauvan ruoissa `sose`, `sormiruoka`
- Lisukkeet (perunat, salaatit ym.) saavat `lisuke`-tagin. Kasvisruoka-lisuke voi saada myös `kasvis`-tagin.
- Kategoria-, top-, uusi- ja menu-tagit ovat "metatageja" (`isMeta`), eikä niitä näytetä tavallisina tageina.
- **Kuvakkeet** `TAG_ICON`-vakiossa (keittokirja.html): tagi → `ICONS`-kuvakeavain. Uudelle tagille lisää rivi sinne (ja tarvittaessa
  uusi piirretty kuvake `ICONS`iin, ks. Kuvakkeet); muuten tagi näkyy listarivillä tekstinä. Nykyiset: kuvake samanniminen kuin tagi,
  paitsi lisuke → peruna ja leivonta → leipa. Pata-tagilla ja Arkiruoka-osiolla on sama pata-kuvake.

## Reseptien lisääminen

- Säilytä ainekset ja ohjeet sisällöltään ennallaan. Siisti numerointi ja muotoilu, korjaa kirjoitusvirheet.
- Jos vaiheissa mainittu aines (esim. vesi) puuttuu luettelosta, lisää se luetteloon.
- Väliotsikot aineslistassa omana rivinään, esim. `"Kastike:"` (kaksoispiste mukaan; sivu näyttää rivin otsikkona ilman sitä).
- `prep_minutes` = valmistusaika ilman marinointia, hyytymistä tai huoneenlämpöön ottamista. Mainitse ne `notes`-kentässä.
  Aina mukaan: jos lähteessä ei ole, arvioi vaiheiden ajoista (esivalmistelu + kypsennys) ja kerro arvio.
- `servings` aina mukaan (annosmäärä tarvitaan −/+ -skaalaukseen). Jos lähteessä ei ole, arvioi ainesten perusteella ja
  kerro arvio: pääruoka n. 100–150 g lihaa/kalaa tai 75–100 g kuivaa pastaa per hlö, keitto n. 2,5 dl nestettä per hlö,
  kastikkeet/dipit/marinadit lisukkeena (tyypillisesti 4), alkuruoka-bruschetta 2 palaa per hlö,
  vauvan sose n. 1 dl per ateria (lihasose 1–1½ rkl), vauvan pikkupihvit 2–3 per ateria.
- Jos kategoriaa ei kerrota, päättele se ja kerro valinta. Lisää sopivat päärajaustagit (kana/nauta/kasvis jne.).
- Lisää uudelle reseptille `uusi`-tagi (ei vielä kokeiltu), ellei käyttäjä kerro jo tehneensä sitä; mainitse se raportissa.
- Täytä `step_ings` (vaiheiden ainekset): jokaiselle vaiheelle ne ainesrivit, joita siinä käytetään (myös "lisää loput aineet" -tyyppiset),
  osuus `q` jos aines jaetaan vaiheisiin ("puolet", "loput", "4 rkl", "paistamiseen"), tyhjä lista, jos vaiheessa ei aineksia. Tekstien pitää
  vastata rivejä täsmälleen, joten rakenna SQL:ssä indekseistä: kartta `[[0,1,[3,"puolet"]],[],…]` (yksi alkio per vaihe) →
  `jsonb_build_object('s', instructions->>i, 'i', … ingredients->>j …)` ja tarkista lopuksi, että vaiheita on yhtä monta ja ettei mukana
  ole null- eikä väliotsikkorivejä. Ainekset- tai Ohje-tekstiä myöhemmin muuttaessa päivitä myös `step_ings` (vanha teksti ei enää osu).
- Jos pääruoan lisuke on omana reseptinään keittokirjassa (tai lisätään samalla), merkitse se pääruoan `served_with`-sarakkeeseen.
- Pelkkä linkki → tallenna `source` ja pyydä käyttäjää liittämään ohjeen teksti (iCloud ja monet sivut estävät lukemisen).
- Käytä SQL:ssä dollar-quotingia (`$t$...$t$`, `$j$[...]$j$::jsonb`).
- Raportoi lopuksi lyhyesti, mitä lisättiin ja mitä tulkintoja tehtiin.

## Pakasteiden lisääminen

- Kun Claude lisää paketteja SQL:llä: yksi rivi per paketti (`count` 1, `pack_qty` grammoina, `pack_unit` 'g', `use_by` = pakkauksen
  päivä), nimi täsmälleen sama kuin saman lihan muilla paketeilla (muuten paketit eivät ryhmity samaan korttiin).

## Viinien lisääminen etikettikuvista

Käyttäjä lähettää kuvan pullosta chattiin → Claude lukee etiketin ja lisää viinin suoraan Supabaseen (`execute_sql`).
- **Kentät:** `name` = viinin nimi ilman tuottajaa (esim. "Brunello di Montalcino", "Rioja Gran Reserva"), `producer` erikseen,
  `vintage`, `wine_type`, `grapes`, `region` (tarvittaessa alue suluissa, esim. "Toscana (Brunello di Montalcino)"), `country` suomeksi
  (Italia, Ranska, Espanja, Argentiina), `food_pairing` lyhyesti omin sanoin. Etiketin palkintotarra → `source_rating` +
  `source_name` (esim. "Pronssi, Vuoden punaviini 2025" / "Viinilehti"). `description` = lyhyt tiivistelmä Viinilehden arviosta
  **omin sanoin** (1–2 virkettä: tyyli, aromit, täyteläisyys), linkki arvioon `source_url`:ssa. Ei koskaan kopioitua tekstiä
  (Viinilehti, Alko, Vivino). Jos arviota ei löydy, `description` jää tyhjäksi.
- **Viinilehti** (käyttäjän valinta 13.11.2026: lähdearvioksi Viinilehden tähdet ja kuvaus, ei Vivinon arvioita): haku
  WebSearchilla `viinilehti.fi/viinit <tuottaja> <nimi>`. Tähdet sivun kuvakkeesta (`N-2011-stars.svg`): 5 = Tyylikäs huippuviini,
  4 = Harmoninen, laadultaan erinomainen, 3 = Laadukas ja hyvin tehty, alempi "Sopusuhtainen kokonaisuus" (tähtiä ei näytetä).
  `source_rating` = pelkät tähdet "★★★★" (ei tyylitekstiä, käyttäjän toive 13.11.2026), perään vuosi suluissa "(2021)", jos arvio on
  eri vuosikerrasta, ja palkinto (" · pronssi, Vuoden punaviini 2024"). Alle 3 tähden arviossa teksti "Sopusuhtainen kokonaisuus". `source_name` = "Viinilehti". Rypäleet ja ruokapari (omin sanoin) samasta arviosta.
  Alkon numero on Viinilehden osoitteen alussa (esim. `…/viinit/<numero>-…`); tarkista pullokoko (0,375 l → ei `alko_id`:tä).
  Sivun merkinnät tähtien jälkeen: "Luonteikas viini" (vain osalla) → `source_characterful = true`; juotavuus → `source_readiness`
  (Viinilehden symbolit: lasi = Valmis juotavaksi, pullo kallellaan = Valmis, mutta kehittyy, pullo pystyssä = liian nuori,
  varastoi → "Kehittyy varastoinnin myötä"); hinta-laatusuhde → `source_value`. Huom. Viinilehti voi päivittää saman osoitteen
  uudemman vuosikerran arvioksi (esim. vuosikerran 2016 osoite voi näyttää nyt 2017:n arvion): tarkista otsikon vuosikerta.
  **Käyttäjä lisää linkin sovelluksessa** (Muokkaa → Linkki arvioon) ja pyytää täydentämään: hae linkki kannasta (`source_url`).
  WebFetch ei hyväksy kannasta luettua osoitetta suoraan → hae sivu WebSearchilla (`allowed_domains: viinilehti.fi`, esim. Alkon numero
  + nimi); hakutuloksen sivuteksti sisältää tähtimerkinnät, ja tuloksen osoitteen voi sen jälkeen hakea WebFetchillä. Käyttäjän
  itse kirjoittamaa kuvausta ei korvata.
- **Alko:** haku WebSearchilla `"alko.fi/en/products" <tuottaja> <nimi>` (tai viinikartta.fi, jossa "Alkon tuotenumero").
  Tuotenumero pysyy yleensä samana vuosikerrasta toiseen. Hinta = Alkon hinta (litrahinta × 0,75 + pantti 0,10 €). Jos samaa
  viiniä ei löydy, `alko_id` ja hinta tyhjiksi ja kerrotaan käyttäjälle.
- **Pullot:** jokaisesta pullosta rivi `wine_bottles` (status `kaapissa`). Paikka (`shelf`, `slot`) vain, jos käyttäjä kertoo;
  ostotiedot (`purchased_on`, `purchase_place`, `price`) vain kerrotut. Kuvaa Claude ei voi tallentaa (ei Storage-avainta):
  käyttäjä lisää sen sovelluksessa (Muokkaa → 📷 Lisää kuva).
- **Juomaikkuna** (`drink_from`, `drink_to`, 30.11.2026): arvioi aina kellariin tulevalle viinille ja kerro arvio käyttäjälle. Lähteet:
  Viinilehden juotavuus, tuottajan suositus, kauppojen ja kriitikoiden "drinking window" (WebSearch `<tuottaja> <nimi> <vuosikerta>
  drinking window`), vuosikerran luonne ja tyyli (esim. aikaisin avautuva vuosikerta, Gran Reserva valmis myyntiin tullessa). Kellari on
  viinikaappi 12 °C, joten ikkunaa ei lyhennetä. Ristiriidassa painota kriitikkoa kaupan sijaan. Juodulle viinille ikkunaa ei tarvita.
- **Tarjoilulämpötila ja lasi** (`serve_min`, `serve_max`, `glass_id`, 1.1.2027): täytä aina uudelle viinille. Lämpötila tyylin mukaan: makea
  kuohuva 6–8, kuohuviini ja raikas valkoviini 8–10, täyteläinen tai tammitettu valkoviini 10–12, pinot noir 14–16, kevyt tai keskitäyteläinen
  punaviini 15–17, täyteläinen punaviini 16–18 °C (Systembolaget: punaviini mieluiten enintään 18). Lasi taulusta `wine_glasses`: ensin
  valmistajan oma suositus rypäleelle tai alueelle (Riedelin tuotesivun "Grapes"-luettelo), muuten rakenteeltaan lähin; valko- ja kuohuviinille
  yleislasi, jos sopivampaa ei ole.
- **Ruoat** (`food_tags`): `food_pairing`-tekstin mukaan WFOODS-sanastosta (nauta, lammas, poro = myös riista, kana = myös vaalea liha,
  kala, katkarapu = äyriäiset, kasvis, pasta, pizza, pata = padat ja haudukset, sienet, grilli, makeat). Näillä resepti löytää viinin.
- Tarkista ensin, onko sama viini (nimi + tuottaja + vuosikerta) jo kellarissa → silloin vain uusi pullo.
- Jos viini on viinien ostoslistalla (`to_buy`), sovellus poistaa merkinnän, kun pullo lisätään sovelluksessa; SQL:llä lisätessä aseta
  `to_buy = false` saman tuottajan + nimen viineille itse.

## Juotujen viinien tuonti Vivinosta

Käyttäjä on skannannut juomansa viinit Vivinoon ("jos olen skannannut, olen myös juonut sen").
1. **Vienti:** Vivinon tilin asetuksista tietojen lataus (tai pyyntö Vivinon tuelle). Vivino lähettää zip-tiedoston
   sähköpostiin, ja käyttäjä liittää sen chattiin.
2. **Käytä vain `full_wine_list.csv`:tä.** Zipissä on myös henkilötietoja (profiili, sähköposti, kirjautumisten IP-osoitteet ja
   sijainnit): niitä ei lueta, käytetä eikä tallenneta minnekään. Vivinon dataa ei laiteta repoon.
3. **Viinit:** Winery → `producer`, Wine name → `name`, Vintage, Wine type → `wine_type` (Red Wine = punainen jne.), Region →
   `region` (alue suluissa kuten etiketeissä), Country suomeksi. Sama viini (tuottaja + nimi + vuosikerta) kerran.
   `food_tags` ruokaparin mukaan (ks. edellinen luku); juomaikkunaa ei tarvita juoduille.
   **Juontikerrat:** jokaisesta skannauksesta `wine_bottles`-rivi, status `juotu`, `purchased_on` = Scan date (skannattu ostaessa,
   käyttäjän päätös 13.11.2026), `opened_on` tyhjä.
   Oma arvio (Your rating) pyöristetään lähimpään kokonaiseen tähteen (3,9 → 4) juontikerran `rating`-kenttään, ja
   `own_rating` päivitetään (uusin tähditetty). **Vivinon keskiarvoja, arvioita ja kuvauksia ei tuoda.** Lähdearvio Viinilehdestä
   (ks. edellinen luku).
   **Kuva:** Label image (käyttäjän oma etikettikuva Vivinossa, `https://images.vivino.com/labels/…`) → `wines.image_url`, vain jos
   `image_path` puuttuu (sivu käyttää `image_url`:ia varalla). Kuva on Vivinon palvelimella: se ei ole varmuuskopiossa ja katoaa,
   jos Vivino poistaa sen. Työtilasta images.vivino.com ei näy (verkkoesto), joten näkyvyys tarkistetaan sivulla. Oman kuvan
   tallennus (Muokkaa → 📷 Vaihda kuva) korvaa linkin.
4. **Päällekkäiset:** jos sama viini on jo kellarissa (esim. kaapissa), kysy käyttäjältä, skannasiko hän sen ostaessaan (ei
   lisätä mitään) vai onko pullo jo juotu (juontikerta, ostopäivä = skannauspäivä). Vivinon vuosikerta voi olla väärin: vertaa etikettiin.
   Vivino voi tunnistaa myös koko viinin väärin: käyttäjän tieto (esim. Viinilehti-linkki) voittaa. Korjaa sama `wines`-rivi, jolloin
   juontikerrat ja kuva säilyvät.

## Kuvitetun menun tuominen (Claude Design -canvas)

1. Lue canvasin tiedostot Artifact-työkalulla (`project/canvas.json` ja artboardit `project/*.dc.html`).
2. Muunna jokainen artboard tavalliseksi HTML:ksi: `<helmet>`-sisältö `<head>`-osaan, `<x-dc>` puretaan,
   kaikki `<script>`-tagit pois, lisätään `<style>html,body{margin:0;overflow:hidden}</style>`.
   Kuvat upotetaan data-URI:na. Pakkaa PNG (esim. PIL `quantize(16)`), jotta SQL-lause pysyy pienenä.
3. Lisää `menus`-rivi (name = sama kuin reseptien `menu:`-tagi) ja `menu_pages`-rivit
   (kind, title, html, width/height = artboardin koko, sort). Tarkista `md5(html)` paikalliseen tiedostoon.
4. Sivut näytetään `<iframe sandbox="" srcdoc=…>`-kehyksessä skaalattuna näytön levyiseksi. Skriptit eivät aja.
5. Menun reseptit linkittyvät `menu:<nimi>`-tagilla. Viinilistan viinit voi lisätä myös `wines`-tauluun.

Nykyiset menut: ks. projektin dokumentti `claude/tyon-tila.md`.

## Herätys (Supabase ei pausetu)

- Supabase pausettaa ilmaisprojektin, jos käyttöä ei ole 7 päivään. Estetään GitHub Actionsilla:
  `.github/workflows/supabase-heratys.yml` kutsuu päivittäin RPC:tä `public.keepalive()` julkisella avaimella.
- `keepalive()` on security definer ja anonin kutsuttavissa. Se päivittää rivin `private.heartbeat`
  (korkeintaan kerran tunnissa) ja palauttaa vain kellonajan, ei dataa. Advisorin varoitus siitä on tarkoituksellinen.
- Viimeisimmän herätyksen näkee kyselyllä `select * from private.heartbeat;`.
- Jos repoon ei tule committeja 45 päivään, workflow päivittää `.github/heratys.txt`-tiedoston, koska GitHub
  poistaa ajastukset käytöstä julkisissa repoissa 60 päivän hiljaisuuden jälkeen.
- Jos projekti on silti pausella: Supabasen hallintapaneeli → "Resume project". Data säilyy.

## Varmuuskopiot

Supabase ei varmuuskopioi ilmaistason projektia, ja tietokannan varmuuskopio ei sisältäisi Storagen kuvia.

- **Automaattinen:** yksityinen repo `tv62/keittokirja-varmuuskopio` (EI julkinen, sisältää perheen datan).
  GitHub Actions (`.github/workflows/varmuuskopio.yml`) ajaa `varmuuskopioi.py`:n sunnuntaisin 01.37 UTC, käsin
  (Actions → Varmuuskopio → Run workflow) ja aina kun ohjelma tai workflow muuttuu.
  - Hakee REST-rajapinnasta taulut `recipes`, `wines`, `wine_bottles`, `wine_glasses` (1.1.2027), `menus`, `menu_pages`, `meal_plan`, `meal_plan_notes`, `plan_settings`, `shop_checks`,
    `freezer_items` (9.12.2026), `plants`, `plant_events`, `plant_trips` (13.12.2026)
    (→ `data/<taulu>.json`; `TABLES` = taulu → järjestyssarake, meal_plan_notes järjestetään `day`-sarakkeella, shop_checks `key`-sarakkeella), RPC:llä
    `backup_family_members()` (→ `data/family_members.json`) ja bucketin `recipe-images` kuvat (→ `kuvat/`, vain uudet;
    poistetut poistetaan, historia säilyttää). Lisäksi `viimeisin.txt`, jolloin jokainen ajo on oma committinsa.
  - Avain: repon salaisuus `SUPABASE_SECRET_KEY` (Supabasen salainen avain nimeltä "varmuuskopio", `sb_secret_…`).
    Lähetetään vain `apikey`-otsakkeessa. Ohjelma keskeyttää, jos avain ei ole salainen tai tulos olisi tyhjä.
  - Jos lisäät uuden taulun, lisää se `TABLES`-sanakirjaan `varmuuskopioi.py`:ssä. Repo on iso (kuvat): kloonaa kevyesti
    `git clone --depth 1 --filter=blob:none --sparse …` (vain juuren tiedostot).
  - Ajon tilan näkee: `gh run list -R tv62/keittokirja-varmuuskopio`. Repo pitää liittää sessioon (`add_repo`).
- **Pyynnöstä ("tee varmuuskopio"):** hae rivit `execute_sql`:llä (`row_to_json(x)::text`) ja per rivi `md5`,
  kirjoita tiedostoon ja tarkista md5:t (kopiointivirheiden varalta), kokoa JSON + luettava HTML ja lähetä käyttäjälle.
  Kuvia ei saa tällä tavalla mukaan. Helpompi: lue tuorein tila suoraan varmuuskopioreposta.
- **Palautus:** rivit ovat JSON-muodossa sellaisinaan → `insert … on conflict (id) do update` (`execute_sql`, dollar-quoting).
  Viitatut taulut ensin (esim. `wine_glasses` ennen `wines`, `wines` ennen `wine_bottles`).
  Kuvat palautetaan bucketiin samoille poluille (vaatii salaisen avaimen tai käyttäjän lataamaan sivun kautta).

## Tunnetut asiat ja backlog

- "Leaked password protection" ei ole päällä (saattaa vaatia maksullisen Supabase-tason).
- **Backlog** (käyttäjän toive 11/2026): toteuttamattomat ideat ja suunnitteilla olevat ominaisuudet ovat claude.ai-projektin
  "Keittokirja" dokumentissa `claude/backlog.md` (Projects-työkalu `project_read` / `project_write`), EI tässä tiedostossa.
  - Kun käyttäjä siirtää idean myöhemmäksi, lisää se backlogiin. Kun idea toteutetaan, poista se backlogista ja kuvaa
    toteutus tähän tiedostoon.
  - "Näytä backlog" → lue dokumentti ja listaa lyhyesti. Jos Projects-työkalua ei ole, kerro se käyttäjälle.
