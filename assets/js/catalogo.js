/* MOLDE · catálogo del sitio.
   Para sumar, sacar o renombrar cortes, se edita solo este archivo.
   unidad: "kg" | "paquete" | "pack" | "bolsa"   ·   paso y minimo en esa unidad
   foto: nombre de la imagen en assets/img (sin -800/-1600 ni extensión) o null
   precio: en pesos, por la unidad indicada (kg, paquete, pack o bolsa). Se usa para el total estimado.
   etiqueta: opcional ("Más pedido", "Recomendado"...).
   Fuente: lista de precios de noviembre 2026 (PDF de MOLDE). Al cambiar la lista, actualizar precios y "lista". */
window.MOLDE = {
  whatsapp: "5491170633850",          // formato internacional, sin + ni espacios
  whatsappVisible: "11 7063 3850",
  instagram: "molde.carnes",
  // redes del cierre: poner la dirección completa para que aparezca el logo (null = oculto)
  redes: {
    instagram: "https://www.instagram.com/molde.carnes/",
    youtube: null,
    tiktok: null
  },
  lista: "noviembre 2026",

  categorias: [
    { id: "novillo", nombre: "Novillo", foto: "parrilla" },
    { id: "cerdo", nombre: "Cerdo", foto: "fuego" },
    { id: "achuras", nombre: "Achuras y embutidos", foto: "parrilla2" },
    { id: "fuego", nombre: "La previa y el fuego", foto: "carbon" },
    { id: "milanesas", nombre: "Milanesas", foto: "tabla" }
  ],

  productos: [
    { id: "vacio-entero", cat: "novillo", nombre: "Vacío entero", detalle: "La pieza completa", unidad: "kg", paso: 0.5, minimo: 1, foto: "vacio", precio: 23450 },
    { id: "vacio-porcionado", cat: "novillo", nombre: "Vacío porcionado", detalle: "En porciones listas para el fuego", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "vacio", precio: 26600 },
    { id: "bife-de-vacio", cat: "novillo", nombre: "Bife de vacío", detalle: "Cortado en bifes", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 33900 },
    { id: "entrana", cat: "novillo", nombre: "Entraña", detalle: "Sin membrana, vuelta y vuelta", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "entrana", precio: 44900, etiqueta: "Más pedido" },
    { id: "asado-banderita", cat: "novillo", nombre: "Asado banderita", detalle: "Tira de asado con hueso", unidad: "kg", paso: 0.5, minimo: 1, foto: "banderita", precio: 35500, etiqueta: "Ideal parrilla" },
    { id: "asado-ventana", cat: "novillo", nombre: "Asado ventana", detalle: "Corte ancho de asado", unidad: "kg", paso: 0.5, minimo: 1, foto: null, precio: 29500 },
    { id: "costillar", cat: "novillo", nombre: "Costillar", detalle: "Para cocción lenta", unidad: "kg", paso: 0.5, minimo: 1, foto: null, precio: 21500 },
    { id: "colita-de-cuadril", cat: "novillo", nombre: "Colita de cuadril", detalle: "Pieza entera", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "colita", precio: 27600 },
    { id: "picana", cat: "novillo", nombre: "Picaña", detalle: "Con su capa de grasa", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 29100 },
    { id: "entrecostilla", cat: "novillo", nombre: "Entrecostilla", detalle: "Corte de asado", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 20600 },
    { id: "lomo", cat: "novillo", nombre: "Lomo sin cordón", detalle: "Pieza limpia", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "lomo", precio: 42650 },
    { id: "bife-de-chorizo", cat: "novillo", nombre: "Bife de chorizo", detalle: "Entero o en bifes", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "bife_de_chorizo", precio: 33800 },
    { id: "ojo-de-bife", cat: "novillo", nombre: "Ojo de bife", detalle: "Entero o en bifes", unidad: "kg", paso: 0.5, minimo: 0.5, foto: "ojo_de_bife", precio: 37000, etiqueta: "Recomendado" },

    { id: "matambrito", cat: "cerdo", nombre: "Matambrito", detalle: "De cerdo", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 28000 },
    { id: "bondiola", cat: "cerdo", nombre: "Bondiola", detalle: "De cerdo", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 19250 },
    { id: "carre", cat: "cerdo", nombre: "Carré", detalle: "De cerdo", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 19250 },

    { id: "molleja", cat: "achuras", nombre: "Molleja", detalle: "Para la parrilla", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 41000 },
    { id: "chorizo", cat: "achuras", nombre: "Chorizo bombón", detalle: "La Divisa · al vacío", unidad: "paquete", paso: 1, minimo: 1, foto: "chorizo", precio: 9800 },
    { id: "morcilla", cat: "achuras", nombre: "Morcilla bombón", detalle: "La Divisa · al vacío", unidad: "paquete", paso: 1, minimo: 1, foto: "morcilla", precio: 8050 },
    { id: "salchicha", cat: "achuras", nombre: "Salchicha parrillera", detalle: "La Divisa · al vacío", unidad: "paquete", paso: 1, minimo: 1, foto: null, precio: 11350 },

    { id: "provoletas", cat: "fuego", nombre: "Provoletas", detalle: "2 unidades, 300 g", unidad: "pack", paso: 1, minimo: 1, foto: "provoleta", precio: 20000 },
    { id: "carbon", cat: "fuego", nombre: "Carbón", detalle: "Bolsa de 4 kg", unidad: "bolsa", paso: 1, minimo: 1, foto: "carbon", precio: 8950 },
    { id: "maderitas", cat: "fuego", nombre: "Maderitas", detalle: "Para prender el fuego", unidad: "pack", paso: 1, minimo: 1, foto: null, precio: 4200 },

    { id: "peceto-milanesa", cat: "milanesas", nombre: "Peceto feteado", detalle: "Listo para hacer milanesas", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 27600 },
    { id: "nalga-milanesa", cat: "milanesas", nombre: "Nalga feteada", detalle: "Lista para hacer milanesas", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 27350 },
    { id: "milanesas-peceto", cat: "milanesas", nombre: "Milanesas de peceto", detalle: "Listas para cocinar", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 32500 },
    { id: "milanesas-nalga", cat: "milanesas", nombre: "Milanesas de nalga", detalle: "Listas para cocinar", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 30500 },
    { id: "milanesas-pollo", cat: "milanesas", nombre: "Milanesas de pollo", detalle: "Listas para cocinar", unidad: "kg", paso: 0.5, minimo: 0.5, foto: null, precio: 17000 }
  ]
};
