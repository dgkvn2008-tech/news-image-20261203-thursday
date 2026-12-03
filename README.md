# news-image-20261203

A one-page summary of Thursday 3 December 2026's world news in one 1024x1024 image: Russian strikes across Ukraine, a Houthi missile over Riyadh, Nvidia's Jensen Huang before the US Senate, South Korea's ex-first lady, Kim Jong Un leaving China, floods in Baja California, famine warnings in the Horn of Africa, Europe's AI pact, Japan–China tensions, EU visa curbs on Russians, bitcoin's quantum scare, Cuba and Iran.

`src/card.html` is the layout it was rendered from (headless Chrome, 1024x1024); `main.ts` copies `entry.png` to `/output`.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
