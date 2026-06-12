# Bell'Italia

Landing page animata sui luoghi più belli d'Italia — **HTML + CSS/SCSS + JS
vanilla** con **GSAP, ScrollTrigger e Lenis**. Nessun build, nessuna dipendenza
da installare.

## Sezioni

- **Hero** — carosello a tutto schermo con 8 destinazioni (Dolomiti, Positano,
  Bellagio, Cinque Terre, Colosseo, Venezia, Val d'Orcia, Matera).
- **Cartoline** — diario di polaroid che salgono e si spargono per la sezione
  con lo scroll.
- **Tradizioni & sapori** — griglia di foto tipiche che zooma allo scroll.

## Avvio

È un sito statico: apri `index.html`, oppure servilo localmente:

```bash
python -m http.server 5500
# http://localhost:5500
```

GSAP, ScrollTrigger e Lenis sono caricati da CDN; serve una connessione a
internet per font e immagini (Wikimedia Commons).

## File

- `index.html` — markup
- `style.css` — stili (sorgente in `style.scss`)
- `script.js` — dati + animazioni
