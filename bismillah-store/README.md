# Bismilah — 100% Halal Meat · Online store V1 (MVP)

Static, mobile-first store (Spanish, COP). No build step: open `index.html` or host the folder anywhere.

## What's in V1
- Catalog: Res, Pollo, Cordero + suggested **Combos** (asado, mercado semanal, sancocho, fit).
- Sell by weight (0.5 kg steps, quick picks 0.5/1/2/3/5 kg) or by unit; cut/preparation chips; per-item notes (sin grasa, porciones, al vacío).
- Cart saved in the browser, free-delivery progress bar, minimum order, delivery vs. pickup, day + time slot.
- Checkout sends a formatted order to the shop's **WhatsApp** (how Colombians already buy from butchers).
- Payments:
  1. **Contraentrega** — cash or datáfono on delivery (most trusted in Colombia).
  2. **Nequi / Daviplata / Bre-B / Bancolombia** transfer — customer sends receipt in WhatsApp.
  3. **Wompi** (Bancolombia) — card, PSE, Nequi, Botón Bancolombia. Off until keys are added.
- Weight-adjustment disclaimer (±5%), halal trust badges, floating WhatsApp button, Google Maps link.

## Files
| File | Purpose |
|---|---|
| `config.js` | **Edit this**: WhatsApp, address, hours, delivery fee, payment details, Wompi keys |
| `products.js` | Products and prices |
| `app.js`, `styles.css`, `index.html` | Store |
| `api/wompi-signature.js` | Serverless function that signs Wompi payments (needs `WOMPI_INTEGRITY_SECRET`) |

## To go live
1. Fill every `TODO` in `config.js`.
2. Confirm combo prices and delivery fee / free-delivery threshold.
3. Deploy the folder to **Vercel** (free; also runs `/api`) and connect a domain (e.g. `bismilahhalal.co`, ~COP 100k/yr).
4. Online payments: open a **Wompi** account (needs RUT + Cámara de Comercio + bank account) → copy the public key into `config.js`, set `WOMPI_INTEGRITY_SECRET` in Vercel, set `wompi.enabled: true`.
5. Add real product photos (replace emoji thumbnails) and claim the Google Business profile link to the site.
