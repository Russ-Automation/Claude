// Catálogo — precios en COP. unit: "kg" (se vende por peso) o "und" (por unidad)
// step = incremento del selector de cantidad. tag = etiqueta destacada.
window.CATEGORIES = [
  { id: "res", name: "Res", emoji: "🐄" },
  { id: "pollo", name: "Pollo", emoji: "🐔" },
  { id: "cordero", name: "Cordero", emoji: "🐑" },
  { id: "combos", name: "Combos", emoji: "🎁" }
];

window.PRODUCTS = [
  // ---------- RES ----------
  { id: "res-cadera", cat: "res", name: "Cadera, bola o centro", desc: "Cortes magros para bistec, sudado o carne en polvo.", price: 44000, unit: "kg", step: 0.5, tag: "Más vendido", cuts: ["Entero", "Bistec", "Cubos", "Molido"] },
  { id: "res-costilla", cat: "res", name: "Costilla de res", desc: "Ideal para caldo, sancocho y asado.", price: 38000, unit: "kg", step: 0.5, cuts: ["Entera", "Trozada"] },
  { id: "res-sobrebarriga", cat: "res", name: "Sobrebarriga", desc: "Clásica colombiana: sudada, a la criolla o gratinada.", price: 38000, unit: "kg", step: 0.5 },
  { id: "res-molida", cat: "res", name: "Molida especial", desc: "Para hamburguesas, albóndigas, kibbeh y pastel.", price: 46000, unit: "kg", step: 0.5, tag: "Popular" },
  { id: "res-gulash", cat: "res", name: "Gulash", desc: "En cubos, listo para guisar.", price: 48000, unit: "kg", step: 0.5 },
  { id: "res-churrasco", cat: "res", name: "Churrasco – punta de anca", desc: "El rey de la parrilla. Jugoso y con su gordito.", price: 60000, unit: "kg", step: 0.5, tag: "Parrilla", cuts: ["Pieza entera", "Churrascos", "Medallones"] },
  { id: "res-lomo", cat: "res", name: "Lomo fino", desc: "El corte más tierno. Para medallones y ocasiones especiales.", price: 75000, unit: "kg", step: 0.5, tag: "Premium", cuts: ["Pieza entera", "Medallones", "Tiras"] },
  { id: "res-chata", cat: "res", name: "Chata", desc: "Corte premium de sabor intenso, ideal a la plancha.", price: 75000, unit: "kg", step: 0.5, tag: "Premium" },
  { id: "res-cola", cat: "res", name: "Cola", desc: "Para cola sudada y caldos con mucho sabor.", price: 36000, unit: "kg", step: 0.5 },
  { id: "res-corazon", cat: "res", name: "Corazón", desc: "Para anticuchos y pinchos.", price: 26000, unit: "kg", step: 0.5 },
  { id: "res-higado", cat: "res", name: "Hígado", desc: "Fresco, rico en hierro.", price: 26000, unit: "kg", step: 0.5 },
  { id: "res-chunchullo", cat: "res", name: "Chunchullo", desc: "Limpio, listo para fritar.", price: 15000, unit: "kg", step: 0.5 },
  { id: "res-pata", cat: "res", name: "Pata de res", desc: "Para caldo de pata y gelatina. Precio por unidad.", price: 25000, unit: "und", step: 1 },

  // ---------- POLLO ----------
  { id: "pollo-entero", cat: "pollo", name: "Pollo entero blanco", desc: "Pollo blanco fresco, sacrificio halal.", price: 22500, unit: "kg", step: 0.5, tag: "Mejor precio", cuts: ["Entero", "En presas", "Mariposa"] },
  { id: "pollo-pechuga-hueso", cat: "pollo", name: "Pechuga con hueso", desc: "Jugosa, para horno o sudado.", price: 25000, unit: "kg", step: 0.5 },
  { id: "pollo-pechuga-sin", cat: "pollo", name: "Pechuga sin hueso", desc: "Filete limpio, alta en proteína.", price: 30000, unit: "kg", step: 0.5, tag: "Fit" },
  { id: "pollo-pechuga-tajada", cat: "pollo", name: "Pechuga tajada", desc: "Fileteada delgada, lista para la plancha o apanar.", price: 35000, unit: "kg", step: 0.5 },
  { id: "pollo-pierna", cat: "pollo", name: "Pierna pernil", desc: "Muslo y contramuslo, perfecto para asar.", price: 25000, unit: "kg", step: 0.5 },
  { id: "pollo-alitas", cat: "pollo", name: "Alitas de pollo", desc: "Para BBQ, picantes o al horno.", price: 16000, unit: "kg", step: 0.5, tag: "Popular" },
  { id: "pollo-visceras", cat: "pollo", name: "Vísceras de pollo", desc: "Mollejas, corazones e hígados.", price: 16000, unit: "kg", step: 0.5 },

  // ---------- CORDERO ----------
  { id: "cordero-completo", cat: "cordero", name: "Cordero completo", desc: "Animal completo, despiece a su gusto. Ideal para Eid y reuniones.", price: 45000, unit: "kg", step: 1, tag: "Por encargo", cuts: ["Despiece tradicional", "Para mandi/kabsa", "Para asar entero"] },
  { id: "cordero-pierna", cat: "cordero", name: "Pierna de cordero", desc: "Para horno lento, mandi o biryani.", price: 50000, unit: "kg", step: 0.5, tag: "Premium", cuts: ["Entera", "Trozada", "Deshuesada"] },
  { id: "cordero-brazo", cat: "cordero", name: "Brazo de cordero", desc: "Sabroso y tierno, ideal guisado.", price: 50000, unit: "kg", step: 0.5, cuts: ["Entero", "Trozado"] },
  { id: "cordero-costilla", cat: "cordero", name: "Costilla de cordero", desc: "Para la parrilla o al horno con especias.", price: 48000, unit: "kg", step: 0.5 },

  // ---------- COMBOS (sugeridos — precios a confirmar por el negocio) ----------
  { id: "combo-asado", cat: "combos", name: "Combo Asado Familiar", desc: "1 kg churrasco + 1 kg costilla de res + 1 kg alitas + 1 kg pierna pernil. Rinde 6–8 personas.", price: 132000, oldPrice: 139000, unit: "und", step: 1, tag: "Ahorre 5%" },
  { id: "combo-semana", cat: "combos", name: "Mercado de la Semana", desc: "1 kg molida + 1 kg cadera + 1 kg pechuga sin hueso + 1 pollo entero (~2 kg).", price: 157000, oldPrice: 165000, unit: "und", step: 1, tag: "Ahorre 5%" },
  { id: "combo-sancocho", cat: "combos", name: "Combo Sancocho Trifásico", desc: "1 kg costilla de res + 1 kg pierna pernil + 1 kg cola.", price: 94000, oldPrice: 99000, unit: "und", step: 1, tag: "Domingo" },
  { id: "combo-fit", cat: "combos", name: "Combo Fit Proteína", desc: "2 kg pechuga sin hueso + 1 kg molida especial. Porcionado en bolsas de 250 g.", price: 101000, oldPrice: 106000, unit: "und", step: 1, tag: "Fit" }
];
