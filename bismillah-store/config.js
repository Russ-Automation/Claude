// ============================================================
//  CONFIGURACIÓN DE LA TIENDA — edite solo este archivo
// ============================================================
window.STORE_CONFIG = {
  name: "Bismilah — Carnicería 100% Halal",
  // WhatsApp del negocio, formato internacional SIN "+" ni espacios (Colombia = 57)
  whatsapp: "573000000000", // TODO: número real
  mapsUrl: "https://maps.app.goo.gl/29Gy9s1KpQLcVqqK9",
  address: "Ver ubicación en Google Maps", // TODO: dirección escrita
  city: "Colombia", // TODO: ciudad / barrio
  hours: "Lun–Sáb 8:00 a.m. – 7:00 p.m. · Dom 8:00 a.m. – 1:00 p.m.", // TODO: confirmar

  // Domicilio
  deliveryFee: 8000,          // COP
  freeDeliveryFrom: 150000,   // COP — domicilio gratis desde este valor
  minOrder: 40000,            // COP — pedido mínimo
  deliverySlots: ["8:00 – 11:00 a.m.", "11:00 a.m. – 2:00 p.m.", "2:00 – 5:00 p.m.", "5:00 – 7:00 p.m."],

  // Pagos
  payments: {
    contraentrega: true,                 // efectivo o datáfono al recibir
    transferencia: {                     // Nequi / Daviplata / Bre-B (llave)
      enabled: true,
      nequi: "300 000 0000",            // TODO
      breB: "@bismillah",               // TODO: llave Bre-B
      bancolombia: "Ahorros 000-000000-00" // TODO
    },
    wompi: {                             // Tarjeta, PSE, Nequi, Botón Bancolombia
      enabled: false,                    // poner true cuando tenga llaves
      publicKey: "pub_test_XXXXXXXX",   // TODO: llave pública Wompi
      signatureEndpoint: "/api/wompi-signature", // función serverless (ver /api)
      redirectUrl: ""                    // ej: https://bismillahhalal.co/?pago=ok
    }
  }
};
