# SjakkOla

Sjakktrener i nettleseren: analyse med Stockfish 19, strategikort, direkte partier fra Lichess og kobling til GoChess-brett (Particula) over Bluetooth.

Adresse: https://akrian83.github.io/SjakkOla/

## Installer som app på Android
1. Åpne adressen i **Chrome** på nettbrettet.
2. Trykk **«Installer app»** øverst til høyre i appen, eller Chrome-menyen (⋮) → **«Installer app»** / «Legg til på startskjermen».
3. SjakkOla får eget ikon i app-skuffen, åpnes i fullskjerm uten adresselinje og starter også uten nett (analyse virker; direkte partier krever nett).
4. Nye versjoner hentes automatisk neste gang appen åpnes med nett.

Skjermen holdes våken så lenge brettet er tilkoblet.

## Bruk med GoChess-brettet
1. Åpne adressen i Chrome. Bluetooth-tilkobling krever Chrome eller Edge (ikke iPhone/iPad).
2. Lukk GoChess-appen – brettet kan bare være koblet til én ting om gangen.
3. Trykk «Koble til brett» og velg `GoChessL_…`. Gi tillatelse til «Enheter i nærheten».
4. Havner lysene på feil ruter: trykk «Kalibrer» og løft bonden på e2.

Lysene på brettet: oransje = ta bort brikken, grønn = sett en brikke her, blå = hint/gjetning, rød = trussel.

## Spill og trening (kortet «Hva vil du gjøre?»)
| Modus | Hva |
|---|---|
| 🤖 Mot datamaskinen | Nivå 1–8, velg farge og hvilken hjelp som skal vises. Varsel ved bukk med angremulighet (avansert innstilling). |
| ⚔️ 1 mot 1 | To spillere med sjakkur 5–30 min eller uten klokke, med navn. Egen hjelp per spiller (Ingen/Litt/Mer/Alt eller tilpasset) – vises bare når den spilleren er i trekk. Den ene kan spille på GoChess-brettet og den andre på skjermen. |
| 🌍 Spill på nett | Lichess: finn motstander (10 min+), Lichess AI eller utfordre venner fra vennelisten. Motstanderen kan bruke lichess.org eller Lichess-appen. Innlogging kan overføres fra telefonen med QR-kode eller kode. |
| ⚔️ Utfordringer | Når en venn utfordrer deg på Lichess, dukker et banner opp øverst på skjermen med lyd og vibrering (og systemvarsel med «🔔 Varsle meg»). «Godta og spill» starter partiet. «🏠 Til startskjermen» lar et Lichess-parti gå videre i bakgrunnen. |
| 📺 Direkte | Flagg ved spillerne, søk etter spiller eller land (🇳🇴 Norske spillere), valgfri forsinkelse for å følge TV-sendingen, klokke som teller ned, stillingsverdi i bonder. |
| 📷 Bildelesing | Last opp et skjermbilde (chess.com, Lichess o.l.). Brettet finnes automatisk, og brikkene leses lokalt på nettbrettet ved å sammenligne silhuetter og lære brikkesettet i bildet. Usikre ruter merkes med rødt – kontroller og rett med «Rediger». |
| 🧩 Oppgaver | Taktikkoppgaver fra Lichess etter vanskelighet og tema. Løsningen kan vises trekk for trekk. |
| 📖 Åpninger | Ni åpninger. Feil trekk lyser rødt. |
| 🏆 Gjett trekket | Gjett trekkene i eget eller kjent parti. |
| 📥 Chess.com | Hent egne partier og rating (bare lesing). |
| ⚙️ Mer | PGN-deling, Lichess-analyse, opplesning av trekk, sikkerhetskopi. |

### Hjelp på brettet
Brytere under brettet (eller øverst i høyre kolonne på liggende skjerm): 👆 Mulige trekk (løft en brikke på GoChess-brettet: blått = lovlige ruter), 🔴 Trusler (rød pil, og rødt der brikken kan bli slått), 💡 Beste trekk (lilla: beste brikke og målrute), 📊 Hvem leder, 🧠 Planer, og «Skru av alt». I 1 mot 1 og mot datamaskinen gjelder valget det enkelte partiet. Trusler og beste trekk lyser også på GoChess-brettet. I nettpartier mot mennesker er all hjelp alltid av.

## Filer
- `index.html` – hele appen.
- `sf/` – Stockfish 19 (lite, én tråd), WebAssembly. Faller tilbake til Stockfish 10 fra CDN om WebAssembly ikke virker.
- `manifest.webmanifest`, `sw.js`, `ikon/` – gjør siden installerbar som app og lar den starte uten nett.
- `.github/workflows/pages.yml` – publiserer til GitHub Pages ved push til `main`.

## Lisens og kilder
- Stockfish er GPLv3, se `sf/COPYING-stockfish.txt`. Kildekode: https://github.com/official-stockfish/Stockfish og https://github.com/nmrugg/stockfish.js
- chess.js og brikkebilder (cburnett, lichess) lastes fra CDN.
- GoChess-protokollen er implementert ut fra Particulas offentlige protokollbeskrivelse; ingen kode fra deres SDK er kopiert. Ikke testet mot fysisk brett ennå.

**Lys på GoChess-brettet i ro (som i GoChess-appen):** grønt = brikker du kan flytte (🟢), lilla = beste brikke, eller de to beste brikkene, rødt = motstanderens trussel, og kongen lyser rødt ved sjakk.

**Lys på GoChess-brettet når du løfter en brikke:** grønt = ruta brikken kom fra, blått = mulige trekk, rødt = der kan den bli slått, lilla = beste trekk. «Lilla viser» kan settes til *To beste brikker*, *Beste brikke* (lilla under brikka – løft den, så lyser ruta den bør til lilla) eller *Beste brikke + rute*. «🔦 Test lys» i brett-linja viser alle fargene på rad 4. Lange lyskommandoer deles opp så de kommer fram på alle Android-nettbrett.

**Opplesning:** trekkene leses opp i kø – hvert trekk leses ferdig før neste starter.

**Angre:** «↩️ Angre» finnes både mot datamaskinen og i 1 mot 1 (klokka går tilbake til den som skal trekke). Blar du tilbake med ◀ under et parti, kan du trykke «↩️ Spill videre herfra» – eller bare spille et trekk – så fjernes trekkene etter stillingen. På GoChess-brettet viser lysene hvordan brikkene skal settes tilbake etter en angring.
