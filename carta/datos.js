/* =====================================================================
   Plaza MarVela · /carta — DATOS
   Todo lo que cambia (marcas, local de cada una, cartas) está aquí.
   El mapa 3D, la lista y las fichas se arman solos con este archivo.

   MARCAS
   - local: id del local en el plano (ver PLANO.locales). Vacío ("") = la
     marca sale en la lista pero sin punto en el mapa.
   - estado: "abierto" | "proximamente"
   - carta: null  → muestra «Carta pronto» y el botón de Instagram.
            [ {seccion:"Pizzas", items:[ {nombre:"", desc:"", precio:"$00.000"} ]} ]
     Los precios se copian SOLO de la carta que manda la marca o Diego.
   ===================================================================== */
window.MARVELA = {
  whatsapp: "573176476817",
  whatsappTxt: "317 647 6817",
  instagram: "marvelaplaza",
  direccion: "Cra. 7 con Calle 10 Norte · detrás del parque Carantanta · Popayán",

  marcas: [
    { id: "cheers", nombre: "Pizzería Cheers", categoria: "Pizzería", local: "K-01",
      ig: "cheerspizza", estado: "proximamente", logo: "logos/cheers.webp", fondo: "#ffffff",
      carta: null },
    { id: "jabali", nombre: "Jabalí Texas BBQ", categoria: "Texas BBQ", local: "M-01",
      ig: "jabalitexasbbq", estado: "abierto", logo: "logos/jabali.webp", fondo: "#ffffff",
      carta: null },
    { id: "alitamente", nombre: "Alitamente", categoria: "Alitas", local: "M-02",
      ig: "alitamentepop", estado: "abierto", logo: "logos/alitamente.webp", fondo: "#ffffff",
      carta: null },
    { id: "crepes", nombre: "Crepes", categoria: "Crepes", local: "M-03",
      ig: "", estado: "abierto", logo: "logos/crepes.webp", fondo: "#000000",
      carta: null },
    { id: "chiles", nombre: "Chile's", categoria: "Comida mexicana", local: "M-04",
      ig: "chiles.co", estado: "abierto", logo: "logos/chiles.webp", fondo: "#ffffff",
      carta: null },
    /* Go Papa: sin logo, categoría ni IG todavía (logo:"" muestra el nombre en letras) */
    { id: "go-papa", nombre: "Go Papa", categoria: "", local: "M-05",
      ig: "", estado: "abierto", logo: "", fondo: "#3c3d37",
      carta: null },
    { id: "casa-del-perro", nombre: "La Casa del Perro", categoria: "Comidas rápidas", local: "M-06",
      ig: "lacasadelperropopayan", estado: "abierto", logo: "logos/casa-del-perro.webp", fondo: "#1e1c1d",
      carta: null }
  ]
};

/* =====================================================================
   PLANO — copiado del plano de la landing (index.html, planta de primer
   nivel). Unidades del SVG; ~30 unidades = 1 m. Norte arriba (y menor),
   el antejardín y la calle abajo.
   ===================================================================== */
window.PLANO = {
  escala: 30,
  lote: [[69,174],[1078,174],[1078,400],[1290,400],[1290,1330],[69,1330]],
  casa: [[482,400],[1282,400],[1282,1060],[1015,1060],[970,1110],[895,1110],[850,1060],[656,1060],[656,725],[482,725]],
  vecino: {x:1078, y:174, w:212, h:226},

  locales: [
    {id:"K-01", nombre:"Cocinas", tipo:"Dos cocinas · costado nor-occidental", forma:"cocina", x:172, y:174, w:308, h:185},
    {id:"M-01", tipo:"Módulo en contenedor · costado occidental", forma:"contenedor", x:99, y:500,  w:92, h:125},
    {id:"M-02", tipo:"Módulo en contenedor · costado occidental", forma:"contenedor", x:99, y:660,  w:92, h:130},
    {id:"M-03", tipo:"Módulo en contenedor · costado occidental", forma:"contenedor", x:99, y:841,  w:92, h:129},
    {id:"M-04", tipo:"Módulo en contenedor · costado occidental", forma:"contenedor", x:99, y:1016, w:92, h:131},
    {id:"M-05", tipo:"Módulo en contenedor · costado occidental", forma:"contenedor", x:99, y:1200, w:92, h:132},
    {id:"M-06", tipo:"Módulo en contenedor · costado sur", forma:"contenedor", x:300, y:1246, w:135, h:86},
    {id:"M-07", tipo:"Módulo en contenedor · esquina sur-oriental", forma:"contenedor", x:1118, y:1218, w:162, h:58, rot:-45},
    {id:"T-01", tipo:"Local terraza norte", forma:"terraza", x:487, y:181, w:75,  h:155},
    {id:"T-02", tipo:"Local terraza norte", forma:"terraza", x:982, y:181, w:92,  h:155},
    {id:"L-01", tipo:"Local interior · ala oriental", forma:"interior", x:1005, y:930, w:157, h:130},
    {id:"L-02", tipo:"Local interior · ala oriental", forma:"interior", x:1005, y:795, w:157, h:130},
    {id:"L-03", tipo:"Local interior · ala oriental", forma:"interior", x:1005, y:660, w:157, h:130},
    {id:"L-04", tipo:"Local interior · ala oriental", forma:"interior", x:1005, y:525, w:157, h:130},
    {id:"L-05", tipo:"Local interior · ala nor-oriental", forma:"interior", x:1005, y:405, w:277, h:110},
    {id:"L-06", tipo:"Local interior · ala occidental", forma:"interior", x:664, y:405, w:166, h:100},
    {id:"L-07", tipo:"Local interior · ala occidental", forma:"interior", x:664, y:655, w:166, h:135},
    {id:"L-08", tipo:"Local interior · ala occidental", forma:"interior", x:664, y:795, w:166, h:130},
    {id:"L-09", tipo:"Local interior · ala occidental", forma:"interior", x:664, y:930, w:166, h:130}
  ],

  /* espacios comunes: se ven, no se tocan */
  servicios: [
    {nombre:"Oficina", x:490, y:405, w:166, h:100},
    {nombre:"Admón.",  x:490, y:512, w:166, h:123},
    {nombre:"Tarima",  x:497, y:648, w:159, h:72},
    {nombre:"Baños",   x:664, y:512, w:166, h:135}
  ],
  decks: [
    {x:566,y:181,w:92,h:155},{x:900,y:181,w:82,h:155},
    {x:191,y:500,w:75,h:125},{x:191,y:660,w:75,h:130},{x:191,y:841,w:75,h:129},
    {x:191,y:1016,w:75,h:131},{x:191,y:1200,w:75,h:132},
    {x:1168,y:528,w:114,h:532}
  ],
  verdes: [
    {x:99,y:174,w:69,h:170},{x:266,y:630,w:174,h:620},{x:690,y:1130,w:320,h:120}
  ],
  arboles: [ {x:353,y:1140,r:52, grande:true}, {x:133,y:240,r:30} ],
  fuente: {x:762, y:1180, r:26},
  mesasRedondas: [
    [700,228,26],[782,228,26],[864,228,26],[700,298,26],[782,298,26],[864,298,26],
    [353,700,26],[353,850,26],[353,1000,26],
    [305,455,28],[405,455,28],[305,565,28],[405,565,28],
    [1225,600,27],[1225,722,27],[1225,844,27],[1225,966,27]
  ],
  mesasCuadradas: [
    [500,768],[580,768],[500,858],[580,858],[500,948],[580,948],
    [500,1038],[580,1038],[500,1140],[580,1140]
  ],
  /* zonas que todavía no abren: se ven en gris con «Próximamente» */
  proximamente: [
    {texto:"Próximamente", x:882, y:735, grande:true},
    {texto:"Próximamente", x:780, y:260},
    {texto:"Próximamente", x:1199, y:1247}
  ],
  etiquetas: [
    {texto:"Zona de mesas", x:355, y:510},
    {texto:"Acceso", x:932, y:1140},
    {texto:"Antejardín · calle", x:680, y:1310}
  ]
};
