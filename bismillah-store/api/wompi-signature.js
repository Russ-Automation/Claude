// Función serverless (Vercel / Netlify adaptado) que firma el pago de Wompi.
// La llave de INTEGRIDAD es secreta: nunca debe ir en el navegador.
// Variable de entorno requerida: WOMPI_INTEGRITY_SECRET
const crypto = require("crypto");

module.exports = (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { reference, amountInCents, currency = "COP" } = req.body || {};
  if (!/^BM-[A-Z0-9]{4,10}$/.test(reference || "") || !Number.isInteger(amountInCents) || amountInCents < 100000)
    return res.status(400).json({ error: "Datos inválidos" });
  const secret = process.env.WOMPI_INTEGRITY_SECRET;
  if (!secret) return res.status(500).json({ error: "Falta WOMPI_INTEGRITY_SECRET" });
  const signature = crypto.createHash("sha256").update(`${reference}${amountInCents}${currency}${secret}`).digest("hex");
  res.status(200).json({ signature });
};
