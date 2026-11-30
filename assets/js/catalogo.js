/* MOLDE · catálogo del sitio.
   Para sumar, sacar o renombrar cortes, se edita solo este archivo.
   unidad: "kg" | "paquete" | "pack" | "bolsa"   ·   paso y minimo en esa unidad
   foto: nombre de la imagen en assets/img (sin -800/-1600 ni extensión) o null
   Fuente: lista de precios de mayo 2026 (sin precios: se confirman por WhatsApp). */
window.MOLDE = {
  whatsapp: "5491170633850",          // formato internacional, sin + ni espacios
  whatsappVisible: "11 7063 3850",
  instagram: "molde.carnes",

  categorias: [
    { id: "novillo", nombre: "Novillo", foto: "parrilla" },
    { id: "cerdo", nombre: "Cerdo", foto: "fuego" },
    { id: "achuras", nombre: "Achuras y embutidos", foto: "parrilla2" },
    { id: "fuego", nombre: "La previa y el fuego", foto: "carbon" },
    { id: "milanesas", nombre: "Milanesas", foto: "tabla" }
  ],

  productos: [
    { id: "vacio-entero", cat: "novillo", nombre: "Vacío entero", detalle: "La pieza completa", unidad: "kg", paso: 0.5, minimo: 1, foto: "vacio" },
    { id: "vacio-porcionado", cat: "novillo", nombre: "Vacío porcionado", detalle: "En porciones listas para el fuego", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "vacio" },
    { id: "bife-de-vacio", cat: "novillo", nombre: "Bife de vacío", detalle: "Cortado en bifes", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "entrana", cat: "novillo", nombre: "Entraña", detalle: "Sin membrana, vuelta y vuelta", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "entrana" },
    { id: "asado-banderita", cat: "novillo", nombre: "Asado banderita", detalle: "Tira de asado con hueso", unidad: "kg", paso: 0.5, minimo: 1, foto: "banderita" },
    { id: "asado-ventana", cat: "novillo", nombre: "Asado ventana", detalle: "Corte ancho de asado", unidad: "kg", paso: 0.5, minimo: 1, foto: null },
    { id: "costillar", cat: "novillo", nombre: "Costillar", detalle: "Para cocción lenta", unidad: "kg", paso: 0.5, minimo: 1, foto: null },
    { id: "colita-de-cuadril", cat: "novillo", nombre: "Colita de cuadril", detalle: "Pieza entera", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "colita" },
    { id: "picana", cat: "novillo", nombre: "Picaña", detalle: "Con su capa de grasa", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "entrecostilla", cat: "novillo", nombre: "Entrecostilla", detalle: "Corte de asado", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "lomo", cat: "novillo", nombre: "Lomo sin cordón", detalle: "Pieza limpia", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "lomo" },
    { id: "bife-de-chorizo", cat: "novillo", nombre: "Bife de chorizo", detalle: "Entero o en bifes", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "ojo-de-bife", cat: "novillo", nombre: "Ojo de bife", detalle: "Entero o en bifes", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },

    { id: "matambrito", cat: "cerdo", nombre: "Matambrito", detalle: "De cerdo", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "bondiola", cat: "cerdo", nombre: "Bondiola", detalle: "De cerdo", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "carre", cat: "cerdo", nombre: "Carré", detalle: "De cerdo", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },

    { id: "molleja", cat: "achuras", nombre: "Molleja", detalle: "Para la parrilla", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "chorizo", cat: "achuras", nombre: "Chorizo bombón", detalle: "Al vacío", unidad: "paquete", paso: 1, minimo: 1, foto: "chorizo" },
    { id: "morcilla", cat: "achuras", nombre: "Morcilla bombón", detalle: "Al vacío", unidad: "paquete", paso: 1, minimo: 1, foto: "morcilla" },
    { id: "salchicha", cat: "achuras", nombre: "Salchicha parrillera", detalle: "Al vacío", unidad: "paquete", paso: 1, minimo: 1, foto: null },

    { id: "provoletas", cat: "fuego", nombre: "Provoletas", detalle: "2 unidades de 300 g", unidad: "pack", paso: 1, minimo: 1, foto: "provoleta" },
    { id: "carbon", cat: "fuego", nombre: "Carbón", detalle: "Bolsa de 4 kg", unidad: "bolsa", paso: 1, minimo: 1, foto: "carbon" },
    { id: "maderitas", cat: "fuego", nombre: "Maderitas", detalle: "Para prender el fuego", unidad: "pack", paso: 1, minimo: 1, foto: null },

    { id: "peceto-milanesa", cat: "milanesas", nombre: "Peceto feteado", detalle: "Listo para hacer milanesas", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "nalga-milanesa", cat: "milanesas", nombre: "Nalga feteada", detalle: "Lista para hacer milanesas", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "milanesas-peceto", cat: "milanesas", nombre: "Milanesas de peceto", detalle: "Listas para cocinar", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "milanesas-nalga", cat: "milanesas", nombre: "Milanesas de nalga", detalle: "Listas para cocinar", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null },
    { id: "milanesas-pollo", cat: "milanesas", nombre: "Milanesas de pollo", detalle: "Listas para cocinar", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null }
  ]
};
