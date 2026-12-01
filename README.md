# Nordlyspiloten · The Aurora Pilot

Et tosproget (dansk/engelsk) retro-rumeventyr, hvor DU bestemmer. Grønland, 1958: Du er testpilot i et hemmeligt raketfly, flyver ind i et mærkeligt grønt nordlys og vågner i ruinerne af København i år 2458, med en by af glas og guld svævende over skyerne.

| Kapitel | Afsnit |
|---|---|
| 1 · Fem hundrede år for sent / Five Hundred Years Late | 1–10 |
| 2 · Tycho-stationen / Tycho Station | 101–123 |
| 3 · Kometen Hel / The Comet Hel | 201–219 |
| 4 · Den røde planet / The Red Planet | 301–321 |
| 5 · Titans hemmelighed / The Secret of Titan | 401–419 |

Man kan også starte direkte i et senere kapitel fra forsiden. Fremdrift, opdagelser, sprog og lyd gemmes i browserens localStorage.

## Kør lokalt

```
python -m http.server 8125
```

Åbn http://localhost:8125. Skriv `tjekHistorie()` i konsollen for at tjekke, at alle afsnit kan nås, og at alle tekster findes på begge sprog.

## Udgiv

Siden er statisk og ligger på GitHub Pages (Settings → Pages → Deploy from branch → `main` / root).

## Billeder

Billederne er lavet med MOSS-Image i en lokal ComfyUI. Promptene står i `BILLED-PROMPTS.md`.

```
python lav_billeder.py workflow_api.json                       # alle manglende billeder
python lav_billeder.py workflow_api.json --only 4 --overwrite --seed 99   # lav ét om
```

Originalerne gemmes i `tools/art/originaler/` (ikke i git), og en komprimeret JPG (1200 px) lægges i `assets/art/egne/`, som spillet bruger. `python tools/art/komprimer.py` laver alle JPG'erne igen ud fra originalerne. Kræver Pillow.

## Filer

- `story.js`: titel, kapitler, ting, følgesvende, præstationer og alle afsnit på dansk
- `story-en.js`: de engelske tekster, lagt oven på de danske
- `i18n.js`: brugerfladens tekster
- `game.js`: spilmotoren (fra *Ravnetårnets Hemmelighed*)
- `lav_billeder.py`, `workflow_api.json`: billedgenerering med ComfyUI
