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
    /* carta de Crepes: transcrita de «carta canva.pdf» que mandó Fer el 14-dic (copia en MarVela/cartas/crepes/) */
    { id: "crepes", nombre: "Crepes", categoria: "Crepes", local: "M-03",
      ig: "", estado: "abierto", logo: "logos/crepes.webp", fondo: "#000000",
      carta: [
        {
          "seccion": "Los infaltables",
          "items": [
            {
              "nombre": "Crepe de Pollo y Champiñones",
              "desc": "Tiernos trozos de pechuga de pollo salteados con champiñones en una suave y aromática salsa al vino blanco.",
              "precio": "$24.000"
            },
            {
              "nombre": "Crepe Hawaiano",
              "desc": "El equilibrio perfecto entre dulce y salado con pechuga de pollo, jamón, piña calada, queso derretido, salsa miel mostaza y un toque de orégano.",
              "precio": "$20.000"
            },
            {
              "nombre": "Crepe Campestre de Pollo",
              "desc": "Pollo desmechado, maicitos dulces, maduritos en su punto, aguacate fresco y queso, realzados con crema agria al cilantro.",
              "precio": "$24.000"
            },
            {
              "nombre": "Crepe Trío Clásico",
              "desc": "La combinación infalible de jamón seleccionado, champiñones frescos y queso fundido, bañados en nuestra cremosa salsa bechamel.",
              "precio": "$20.000"
            },
            {
              "nombre": "Crepe César",
              "desc": "Pechuga de pollo a la plancha, tocineta crocante, tomate Cherry confitado, queso fundido y nuestra clásica salsa César de la casa.",
              "precio": "$24.000"
            }
          ]
        },
        {
          "seccion": "Pollo y vegetales",
          "items": [
            {
              "nombre": "Crepe Primavera con Pollo",
              "desc": "Una opción ligera y llena de sabor con pechuga de pollo, vegetales salteados, champiñones, espinaca, tomate cherry y queso en salsa rosa italiana.",
              "precio": "$22.000"
            },
            {
              "nombre": "Crepe Oriental Maracuyá",
              "desc": "Exótica fusión de pechuga de pollo y champiñones salteados en una vibrante salsa artesanal de curry y maracuyá.",
              "precio": "$23.000"
            },
            {
              "nombre": "Crepe Huerta y Bosque (Vegetariano)",
              "desc": "Deliciosa mezcla de champiñones, tomates secos, vegetales frescos de temporada y queso fundido con crema de ajo rostizado y reducción balsámica.",
              "precio": "$22.000"
            }
          ]
        },
        {
          "seccion": "Del mar",
          "items": [
            {
              "nombre": "Crepe Marinero",
              "desc": "Frescos camarones, anillos de calamar y palmitos salteados, bañados en una suave salsa cremosa de mariscos al vino blanco.",
              "precio": "$30.000"
            }
          ]
        },
        {
          "seccion": "Carnes, barril y parrilla",
          "items": [
            {
              "nombre": "Crepe Lomo al Barril",
              "desc": "Jugoso lomo asado al barril con queso derretido y una intensa salsa de pimienta verde que resalta su sabor ahumado.",
              "precio": "$27.000"
            },
            {
              "nombre": "Crepe Lomo del Huerto",
              "desc": "Lomo asado al barril acompañado de tomate cherry confitado, espinaca fresca, champiñones y queso en crema de parmesano y albahaca.",
              "precio": "$28.000"
            },
            {
              "nombre": "Crepe Pulled Pork & Maracuyá BBQ",
              "desc": "Cerdo desmechado de cocción lenta al vino tinto con queso, bañado en BBQ artesanal de maracuyá y coronado con crocante de chicharrón.",
              "precio": "$25.000"
            },
            {
              "nombre": "Crepe Costilla Ahumada",
              "desc": "Suave carne de costilla desmechada con queso fundido y nuestra salsa BBQ especial de panela y café.",
              "precio": "$25.000"
            },
            {
              "nombre": "Crepe Mil y Humo",
              "desc": "Bondiola al barril desmechada, queso mozzarella fundido, tomates secos y salsa de miel mostaza.",
              "precio": "$25.000"
            },
            {
              "nombre": "Crepe de Carnes",
              "desc": "Para los amantes de la carne. Una jugosa mezcla de carne con tocineta ahumada y salsa.",
              "precio": "$25.000"
            },
            {
              "nombre": "Crepe Criollo",
              "desc": "Todo el sabor de nuestra tierra con carne seleccionada, chorizo artesanal, maduritos, maíz tierno y queso en salsa de hogao cremoso.",
              "precio": "$26.000"
            },
            {
              "nombre": "Crepe Montañero",
              "desc": "Una explosión de sabor con carne, chicharrón crocante, chorizo, maduritos, aguacate y queso con salsa fresca de cilantro.",
              "precio": "$27.000"
            },
            {
              "nombre": "Crepe Parrillada",
              "desc": "Pollo y carne asados a la parrilla, tocineta, champiñones y queso fundido, acompañados de salsa BBQ y guacamole fresco.",
              "precio": "$25.000"
            },
            {
              "nombre": "Crepe Smash",
              "desc": "Todo el sabor de una hamburguesa artesanal con carne a la parrilla, tocineta, costilla desmechada, queso, cebolla crujiente y salsa especial de la casa.",
              "precio": "$28.000"
            },
            {
              "nombre": "Crepe Mixto Especial",
              "desc": "Generosa mezcla de carne, jamón, queso, maíz dulce, piña, lechuga fresca y tomate con salsa rosada de la casa.",
              "precio": "$24.000"
            }
          ]
        },
        {
          "seccion": "Crepes dulces",
          "items": [
            {
              "nombre": "Crepe Bosque Rojo",
              "desc": "Dulce combinación de arándanos, fresas y cerezas bañadas en coulis de frutos rojos, acompañado de helado y crema chantilly.",
              "precio": "$24.000"
            },
            {
              "nombre": "Crepe Explosión Oreo",
              "desc": "Abundante Nutella y galleta Oreo triturada, servido con bola de helado, crema chantilly y hilos de chocolate oscuro.",
              "precio": "$22.000"
            },
            {
              "nombre": "Sushi Crepe Frutal",
              "desc": "Divertidos rollitos de crepe rellenos de Nutella, mango, fresa y banano, decorados con crema chantilly y salsa de arequipe.",
              "precio": "$20.000"
            },
            {
              "nombre": "Fettuccine Crepe",
              "desc": "Finas tiras de crepe bañadas en crema de leche y Nutella, acompañadas de durazno, fresa, banano, trozos de Oreo, almendras y helado, decorado con leche en polvo.",
              "precio": "$24.000"
            },
            {
              "nombre": "Cheesecake",
              "desc": "Crema de queso, fresas frescas y galleta triturada.",
              "precio": "$20.000"
            },
            {
              "nombre": "Dulce Pecado",
              "desc": "Oreo, Nutella, galleta fresa y salsa de chocolate blanco aparte en forma de sushi.",
              "precio": "$20.000"
            },
            {
              "nombre": "Dulce Tentación",
              "desc": "Trozos de fresa, banano acompañados de queso y chocolate rallado blanco o negro.",
              "precio": "$22.000"
            },
            {
              "nombre": "Tropical",
              "desc": "Fresa, mango y banano con arequipe y nata.",
              "precio": "$20.000"
            }
          ]
        },
        {
          "seccion": "Entradas",
          "items": [
            {
              "nombre": "Tentación Marina",
              "desc": "4 unidades. Canastitas de plátano rellenas de guacamole con mariscos.",
              "precio": "$20.000"
            },
            {
              "nombre": "Tentación del Barril",
              "desc": "4 unidades. Crujientes canastitas de plátano verde, rellenas de guacamole fresco y bondiola de cerdo al barril, desmechada y bañada en su salsa especial.",
              "precio": "$20.000"
            },
            {
              "nombre": "Papas Coins del Barril",
              "desc": "Bondiola de cerdo al barril, guacamole fresco y un toque de salsa BBQ de la casa.",
              "precio": "$18.000"
            },
            {
              "nombre": "Papas Coins Especiales",
              "desc": "Salchicha, mozzarella, tocineta crocante y salsa especial.",
              "precio": "$16.000"
            }
          ]
        },
        {
          "seccion": "Limonadas",
          "items": [
            {
              "nombre": "Natural",
              "precio": "$8.000"
            },
            {
              "nombre": "Coco",
              "precio": "$12.000"
            },
            {
              "nombre": "Cereza",
              "precio": "$12.000"
            }
          ]
        },
        {
          "seccion": "Sodas",
          "items": [
            {
              "nombre": "Frutos rojos",
              "precio": "$12.000"
            },
            {
              "nombre": "Frutos amarillos",
              "precio": "$12.000"
            },
            {
              "nombre": "Cereza",
              "precio": "$12.000"
            }
          ]
        },
        {
          "seccion": "Cervezas",
          "items": [
            {
              "nombre": "Club",
              "precio": "$8.000"
            },
            {
              "nombre": "Poker",
              "precio": "$8.000"
            },
            {
              "nombre": "Corona",
              "precio": "$10.000"
            }
          ]
        },
        {
          "seccion": "Bebidas calientes",
          "items": [
            {
              "nombre": "Aromática",
              "precio": "$4.000"
            },
            {
              "nombre": "Café",
              "precio": "$5.000"
            },
            {
              "nombre": "Milo",
              "precio": "$6.000"
            },
            {
              "nombre": "Chocolate",
              "precio": "$6.000"
            }
          ]
        },
        {
          "seccion": "Jugos naturales de temporada",
          "items": [
            {
              "nombre": "En agua",
              "precio": "$8.000"
            },
            {
              "nombre": "En leche",
              "precio": "$12.000"
            },
            {
              "nombre": "Milo frío",
              "precio": "$8.000"
            }
          ]
        },
        {
          "seccion": "Otras bebidas",
          "items": [
            {
              "nombre": "Agua",
              "precio": "$4.000"
            },
            {
              "nombre": "Soda",
              "precio": "$4.500"
            },
            {
              "nombre": "Jugo Hit",
              "precio": "$5.500"
            },
            {
              "nombre": "Gaseosa Coca-Cola",
              "precio": "$5.500"
            },
            {
              "nombre": "Gaseosa Postobón",
              "precio": "$5.500"
            }
          ]
        }
      ] },
    { id: "chiles", nombre: "Chile's", categoria: "Comida mexicana", local: "M-04",
      ig: "chiles.co", estado: "abierto", logo: "logos/chiles.webp", fondo: "#ffffff",
      carta: null },
    /* Go Papa: logo de Fer (14-dic); falta categoría e IG */
    { id: "go-papa", nombre: "Go Papa", categoria: "", local: "M-05",
      ig: "", estado: "abierto", logo: "logos/go-papa.webp", fondo: "#000000",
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
