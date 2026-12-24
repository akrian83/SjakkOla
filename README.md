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

## Spill og trening (kortet «Spill og trening»)
| Modus | Hva |
|---|---|
| Mot Stockfish | Nivå 1–8, velg farge. Analysen skjules til partiet er ferdig (valgfritt). Varsel ved feiltrekk med angre – sett brikken tilbake på brettet. Hint i to trinn. |
| Oppgaver | Taktikkoppgaver fra Lichess etter tema og vanskelighet. Feil trekk lyser rødt. Teller løste og feil. |
| Åpninger | Ni åpninger (Italiensk, Spansk, Dronninggambit, London, Najdorf, Fransk, Caro-Kann, Skandinavisk, Kongeindisk). Appen spiller motstanderen. |
| To spillere | Sjakkur 5–30 min med tillegg, analyse etterpå. |
| Gjennomgang | Gjett trekkene i eget eller kjent parti (Operapartiet, Det udødelige, Det eviggrønne). |
| Lichess | Logg inn (OAuth) og spill på brettet: finn motstander (10 min+), Lichess AI eller utfordre en venn. Analyse og hint er av under partiet. |
| Chess.com | Hent egne partier og rating (bare lesing – chess.com tillater ikke spill fra andre apper; bruk GoChess-appen for det). |
| Mer | PGN-deling, åpne i Lichess-analyse, opplesning av trekk, sikkerhetskopi til fil. |

Brettlinja har lysstyrke (100/60/30 %) og varsler lavt batteri.

## Filer
- `index.html` – hele appen.
- `sf/` – Stockfish 19 (lite, én tråd), WebAssembly. Faller tilbake til Stockfish 10 fra CDN om WebAssembly ikke virker.
- `manifest.webmanifest`, `sw.js`, `ikon/` – gjør siden installerbar som app og lar den starte uten nett.
- `.github/workflows/pages.yml` – publiserer til GitHub Pages ved push til `main`.

## Lisens og kilder
- Stockfish er GPLv3, se `sf/COPYING-stockfish.txt`. Kildekode: https://github.com/official-stockfish/Stockfish og https://github.com/nmrugg/stockfish.js
- chess.js og brikkebilder (cburnett, lichess) lastes fra CDN.
- GoChess-protokollen er implementert ut fra Particulas offentlige protokollbeskrivelse; ingen kode fra deres SDK er kopiert. Ikke testet mot fysisk brett ennå.
