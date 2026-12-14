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

  /* franja de la inauguración (hora de Colombia). La inauguración es cuando abra Cheers
     y todavía no tiene fecha (Diego, 14-dic): mientras sea null, la franja no sale.
     Cuando haya fecha: { dia: "AAAA-MM-DD", hasta: "<día siguiente>T00:00:00-05:00" }.
     Antes del día muestra cuenta regresiva, el día dice «hoy» y desde «hasta» deja de salir. */
  inauguracion: null,

  marcas: [
    { id: "cheers", nombre: "Pizzería Cheers", categoria: "Pizzería", local: "K-01",
      ig: "cheerspizza", estado: "proximamente", logo: "logos/cheers.webp", fondo: "#ffffff",
      carta: null },
    { id: "jabali", nombre: "Jabalí Texas BBQ", categoria: "Texas BBQ", local: "M-01",
      ig: "jabalitexasbbq", estado: "abierto", logo: "logos/jabali.webp", fondo: "#ffffff",
      carta: [
        {
          "seccion": "Carnes",
          "items": [
            {
              "nombre": "Brisket",
              "precio": "",
              "desc": "Jugoso pecho de res cubierto con el rub de la casa, ahumado lentamente durante 16 horas. Acompañado de coleslaw y papas a la francesa o corn bread.",
              "tamanos": [
                [
                  "150 g",
                  "$44.000"
                ],
                [
                  "250 g",
                  "$65.000"
                ]
              ]
            },
            {
              "nombre": "Costillas St. Louis",
              "precio": "",
              "desc": "Tiernas costillas de cerdo ahumadas durante 8 horas, bañadas en nuestra salsa BBQ. Acompañado de coleslaw y papas a la francesa o corn bread.",
              "tamanos": [
                [
                  "300 g",
                  "$48.000"
                ],
                [
                  "500 g",
                  "$75.000"
                ]
              ]
            },
            {
              "nombre": "Pulled Pork",
              "precio": "",
              "desc": "Carne de cerdo (pork shoulder o Boston butt) ahumada durante 12 horas, desmenuzada y marinada con el rub de la casa y nuestra salsa BBQ. Acompañado de coleslaw y papas a la francesa o corn bread.",
              "tamanos": [
                [
                  "250 g",
                  "$38.000"
                ],
                [
                  "500 g",
                  "$60.000"
                ]
              ]
            },
            {
              "nombre": "Jamaican Jerk",
              "precio": "$32.000",
              "desc": "Pierna pernil de pollo ahumado estilo Caribbean Jerk a la perfección. Acompañado de coleslaw y papas a la francesa o corn bread."
            }
          ]
        },
        {
          "seccion": "Bandejas",
          "items": [
            {
              "nombre": "Dallas (2 personas)",
              "precio": "$120.000",
              "desc": "125 g de brisket ahumado, 300 g de costillas de cerdo St. Louis, 100 g de pulled pork, pierna pernil de pollo BBQ y 1 chorizo. Acompañado de coleslaw y papas a la francesa o corn bread."
            },
            {
              "nombre": "Memphis (4 personas)",
              "precio": "$240.000",
              "desc": "250 g de brisket ahumado, 400 g de costillas de cerdo St. Louis, 300 g de pulled pork, 2 piernas pernil de pollo BBQ, 2 chorizos, 2 coleslaw, 2 corn bread y 2 acompañamientos. No incluye el maduro."
            },
            {
              "nombre": "Pitmaster (6 personas)",
              "precio": "$380.000",
              "desc": "400 g de brisket ahumado, 600 g de costillas de cerdo St. Louis, 400 g de pulled pork, 3 piernas pernil de pollo BBQ, 4 chorizos, 4 coleslaw, 4 corn bread, 2 mac and cheese, 2 papas, 2 maduros y 2 postres."
            }
          ]
        },
        {
          "seccion": "Sándwiches",
          "items": [
            {
              "nombre": "Sándwich de brisket",
              "precio": "$37.000",
              "desc": "120 g de brisket ahumado, cebolla encurtida, pepinillos encurtidos, queso y salsa BBQ de la casa, con papas a la francesa."
            },
            {
              "nombre": "Sándwich de pulled pork",
              "precio": "$30.000",
              "desc": "120 g de pulled pork, queso y coronado con coleslaw, con papas a la francesa."
            },
            {
              "nombre": "Sándwich de panceta ahumada",
              "precio": "$30.000",
              "desc": "120 g de panceta ahumada y glaseada con un toque picante, queso y salsa, con papas a la francesa."
            },
            {
              "nombre": "Hamburguesa",
              "precio": "$37.000",
              "desc": "220 g de carne de res seleccionada y ahumada, queso cheddar fundido, panceta ahumada, cebolla encurtida, pepinillos encurtidos y salsa, con papas a la francesa."
            }
          ]
        },
        {
          "seccion": "Acompañamientos",
          "items": [
            {
              "nombre": "Mac & Cheese (120 g)",
              "precio": "$12.000",
              "desc": "Macarrones cremosos horneados con salsa de queso cheddar."
            },
            {
              "nombre": "Coleslaw (200 g)",
              "precio": "$8.000",
              "desc": "Ensalada de col y zanahoria rallada con aderezo cremoso."
            },
            {
              "nombre": "Corn Bread",
              "precio": "$10.000",
              "desc": "Pan dulce de maíz con mantequilla y miel."
            },
            {
              "nombre": "Mazorca",
              "precio": "",
              "desc": "Maíz tierno con mantequilla y sal.",
              "tamanos": [
                [
                  "Sola",
                  "$10.000"
                ],
                [
                  "Con queso",
                  "$12.000"
                ],
                [
                  "Con takis",
                  "$12.000"
                ]
              ]
            },
            {
              "nombre": "Maduro",
              "precio": "$12.000",
              "desc": "Plátano maduro con salsa de guayaba y queso fresco rallado."
            },
            {
              "nombre": "Papas a la francesa",
              "precio": "$12.000"
            },
            {
              "nombre": "Chorizo artesanal",
              "precio": "$25.000",
              "desc": "2 chorizos de receta artesanal de cerdo, ahumados a fuego lento, con leve toque picante. Acompañado de coleslaw y papas a la francesa o corn bread."
            }
          ]
        },
        {
          "seccion": "Postre",
          "items": [
            {
              "nombre": "Cheesecake de arándanos",
              "precio": "$16.000"
            }
          ]
        },
        {
          "seccion": "Bebidas",
          "items": [
            {
              "nombre": "Coca-Cola lata",
              "precio": "$6.500"
            },
            {
              "nombre": "Coca-Cola Zero lata",
              "precio": "$6.500"
            },
            {
              "nombre": "Agua (gas)",
              "precio": "$5.500"
            },
            {
              "nombre": "Cerveza lata",
              "precio": "$8.000"
            },
            {
              "nombre": "Refajo",
              "precio": "$8.000"
            }
          ]
        }
      ] },
    { id: "alitamente", nombre: "Alitamente", categoria: "Alitas", local: "M-02",
      ig: "alitamentepop", estado: "abierto", logo: "logos/alitamente.webp", fondo: "#ffffff",
      carta: [
        {
          "seccion": "Alitas (6 unidades)",
          "items": [
            {
              "nombre": "Alitamente Adictiva",
              "precio": "$19.500",
              "desc": "Alitas en nuestra salsa especial a base de piña: dulce, agridulce, un toque picante y una nota cítrica. Con crema de leche y cebollín. Acompañadas de una porción de papas a la francesa."
            },
            {
              "nombre": "BBQ Picosa",
              "precio": "$19.500",
              "desc": "Alitas en salsa BBQ, dulce y con un toque de picor. Con salsa de queso cheddar, crema de leche y cebolla picada. Acompañadas de una porción de papas a la francesa."
            },
            {
              "nombre": "BBQ",
              "precio": "$19.500",
              "desc": "Alitas en salsa BBQ, dulce y ahumada. Con salsa de queso cheddar, crema de leche y cebolla picada. Acompañadas de una porción de papas a la francesa."
            },
            {
              "nombre": "Daniel San",
              "precio": "$19.500",
              "desc": "Alitas en salsa Danielsan: jugo de naranja fresco, ralladura de limón y especias como anís y clavo; cítrica, dulce y con un toque picante. Con crema de leche y cebollín. Acompañadas de una porción de papas a la francesa."
            },
            {
              "nombre": "Limoncito con Ron",
              "precio": "$19.500",
              "desc": "Alitas en salsa de limón con zumo fresco, un toque de Bacardí Limón, ralladura de limón y eneldo. Con crema de leche y choclitos triturados. Acompañadas de una porción de papas a la francesa."
            },
            {
              "nombre": "Mangolombia",
              "precio": "$19.500",
              "desc": "Alitas en salsa de pulpa de mango y especias, con infusión de chiles habaneros: dulce, cítrica y con un picante suave. Con crema de leche y cebollín. Acompañadas de una porción de papas a la francesa."
            },
            {
              "nombre": "Beso Blanco",
              "precio": "$26.000",
              "desc": "Alitas en salsa blanca especiada de mantequilla, queso y crema de leche, con parmesano rallado, pimienta negra y cilantro o cebollín."
            },
            {
              "nombre": "Pad Thai",
              "precio": "$26.500",
              "desc": "Alitas en salsa de inspiración tailandesa a base de tamarindo, con cebollín, cilantro, maní en trocitos y fideos de arroz crujientes. Con papitas."
            }
          ]
        },
        {
          "seccion": "Otros platos",
          "items": [
            {
              "nombre": "Bites de Panceta (300 g)",
              "precio": "$26.500",
              "desc": "Cubitos de panceta de cerdo cocidos y ahumados ocho horas, en salsa BBQ de la casa, con crema de leche y salsa de queso cheddar. Con papas a la francesa y cebollín."
            },
            {
              "nombre": "Fingers de Pollo (5 unidades)",
              "precio": "$26.500",
              "desc": "Fingers de pollo apanados (300 g), con papas a la francesa y salsa Chick fil A."
            }
          ]
        },
        {
          "seccion": "Complementos",
          "items": [
            {
              "nombre": "Aros de cebolla (6 unidades)",
              "precio": "$10.000"
            },
            {
              "nombre": "Dedos de mozzarella (4 unidades)",
              "precio": "$14.000"
            },
            {
              "nombre": "Papas a la francesa",
              "precio": "$6.500"
            }
          ]
        },
        {
          "seccion": "Bebidas",
          "items": [
            {
              "nombre": "Jugos de 16 oz: lulo, mango, maracumango, maracuyá, mora o piña",
              "precio": "$8.000"
            },
            {
              "nombre": "Limonada",
              "precio": "$8.000"
            },
            {
              "nombre": "Agua botella 400 ml",
              "precio": "$4.000"
            },
            {
              "nombre": "Coca-Cola 400 ml",
              "precio": "$5.500"
            },
            {
              "nombre": "Coca-Cola Zero 400 ml",
              "precio": "$5.500"
            },
            {
              "nombre": "Premio 400 ml",
              "precio": "$5.500"
            },
            {
              "nombre": "Quatro 400 ml",
              "precio": "$5.500"
            },
            {
              "nombre": "Jugo Hit (frutas tropicales, mora, mango, lulo o naranja piña)",
              "precio": "$5.500"
            },
            {
              "nombre": "Soda",
              "precio": "$4.500"
            },
            {
              "nombre": "Águila Light",
              "precio": "$8.000"
            },
            {
              "nombre": "Club Colombia Dorada",
              "precio": "$8.000"
            },
            {
              "nombre": "Poker botella",
              "precio": "$8.000"
            },
            {
              "nombre": "Gatorade",
              "precio": "$5.000"
            }
          ]
        }
      ] },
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
      carta: [
        {
          "seccion": "Platos",
          "items": [
            {
              "nombre": "Tacos de res y/o pollo",
              "precio": "$25.900",
              "desc": "3 tortillas de maíz (res o pollo), guacamole y chile."
            },
            {
              "nombre": "Chile con carne",
              "precio": "$25.900",
              "desc": "Frijoles con carne molida, chile y totopos."
            },
            {
              "nombre": "Bandeja ranchera",
              "precio": "$35.000",
              "desc": "Arroz, pico e gallo, frijol refrito, taco de res, enchilada mixta y burro de pollo."
            },
            {
              "nombre": "Enchilada",
              "precio": "$25.900",
              "desc": "Dos tortillas de harina, con carne y/o pollo, queso, bañada en salsa chiles, tomate y lechuga."
            },
            {
              "nombre": "Enchilada ranchera",
              "precio": "$35.000",
              "desc": "Enchilada con arroz mexicano, carne y/o pollo, ensalada acapulco y frijol refrito."
            }
          ]
        },
        {
          "seccion": "Entradas",
          "items": [
            {
              "nombre": "Nachos rancheros",
              "precio": "$15.000",
              "desc": "Totopos con chile, jalapeños, chorizo, frijol refrito, queso y guacamole."
            },
            {
              "nombre": "Nachos de la casa",
              "precio": "$24.900",
              "desc": "Totopos con carne mechada, frijol, queso mozzarella y pico e gallo."
            },
            {
              "nombre": "Nachos con guacamole",
              "precio": "$12.000"
            }
          ]
        },
        {
          "seccion": "Bebidas",
          "items": [
            {
              "nombre": "Gaseosas",
              "precio": "$5.500"
            },
            {
              "nombre": "Cervezas",
              "precio": "$8.000"
            },
            {
              "nombre": "Agua",
              "precio": "$4.000"
            },
            {
              "nombre": "Soda",
              "precio": "$4.500"
            },
            {
              "nombre": "Mr. Tea",
              "precio": "$5.500"
            },
            {
              "nombre": "Jugos Hit",
              "precio": "$5.500"
            }
          ]
        }
      ] },
    /* Go Papa: logo de Fer (14-dic); falta categoría e IG */
    { id: "go-papa", nombre: "Go Papa", categoria: "Salchipapas", local: "M-05",
      ig: "gopapa_", estado: "abierto", logo: "logos/go-papa.webp", fondo: "#000000",
      carta: [
        {
          "seccion": "Para picar",
          "items": [
            {
              "nombre": "Ceviche de chicharrón",
              "precio": "$14.900",
              "desc": "Trozos de chicharrón, guacamole y pico de gallo, acompañados de chips de plátano.",
              "foto": "fotos/go-papa/ceviche-chicharron.webp"
            },
            {
              "nombre": "Carantanta, Crunch & Brinchas",
              "precio": "$14.900",
              "desc": "Carantanta crocante, hogao tradicional y carne desmechada de res.",
              "foto": "fotos/go-papa/carantanta.webp"
            },
            {
              "nombre": "Aros Go Crunch",
              "precio": "$12.900",
              "desc": "Aros de cebolla apanados, guacamole, salsa cheddar y salsa BBQ.",
              "foto": "fotos/go-papa/aros-go-crunch.webp"
            }
          ]
        },
        {
          "seccion": "Nuevas y recomendadas",
          "items": [
            {
              "nombre": "La Malcriada",
              "precio": "$38.900",
              "desc": "Papa colombiana, salchicha llanera, pollo, tocineta crocante, carne desmechada en salsa picosa, queso fundido, guacamole y maduritos. Coronada con salsa cheddar y miel.",
              "foto": "fotos/go-papa/la-malcriada.webp"
            },
            {
              "nombre": "Choritropical",
              "precio": "",
              "desc": "Papa colombiana, salchicha llanera, chorizo coctelero, queso fundido, maduro confitado y guacamole fresco.",
              "tamanos": [
                [
                  "Individual",
                  "$24.900"
                ],
                [
                  "Grande",
                  "$39.900"
                ]
              ],
              "foto": "fotos/go-papa/choritropical.webp"
            },
            {
              "nombre": "Go Barrio",
              "precio": "",
              "desc": "Salchicha tradicional, papa crocante, queso fundido, pollo desmechado, tocineta crujiente y salsa Go Papa.",
              "tamanos": [
                [
                  "Individual",
                  "$17.900"
                ],
                [
                  "Para 2",
                  "$29.800"
                ],
                [
                  "Grupal",
                  "$62.900"
                ]
              ],
              "foto": "fotos/go-papa/go-barrio.webp"
            },
            {
              "nombre": "Clásica Americana",
              "precio": "",
              "desc": "Papas crujientes, salchicha llanera, tocineta ahumada en reducción agridulce de la casa, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Individual",
                  "$22.900"
                ],
                [
                  "Para 2",
                  "$39.900"
                ]
              ],
              "foto": "fotos/go-papa/clasica-americana.webp"
            },
            {
              "nombre": "Costillón Go Papa (grupal)",
              "precio": "$37.900",
              "desc": "Costilla de cerdo con panceta crujiente, papas en cascos fritas, guacamole y salsa BBQ.",
              "foto": "fotos/go-papa/costillon.webp"
            },
            {
              "nombre": "Costilla San Luis Go Papa",
              "precio": "$40.000",
              "foto": "fotos/go-papa/costilla-san-luis.webp"
            }
          ]
        },
        {
          "seccion": "Salchipapas premium",
          "items": [
            {
              "nombre": "Especial de la casa Go Papa",
              "precio": "",
              "desc": "Papas crujientes, salchicha llanera, carne mechada, chicharrón, chorizo, hogao artesanal, huevo de codorniz, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Individual",
                  "$32.900"
                ],
                [
                  "Para 2",
                  "$56.900"
                ],
                [
                  "Grupal",
                  "$94.900"
                ]
              ],
              "foto": "fotos/go-papa/especial-go-papa.webp"
            },
            {
              "nombre": "Montañera BBQ",
              "precio": "",
              "desc": "Papas, salchicha llanera, costilla en salsa BBQ, maduro calado, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Individual",
                  "$32.900"
                ],
                [
                  "Para 2",
                  "$54.900"
                ],
                [
                  "Grupal",
                  "$85.900"
                ]
              ],
              "foto": "fotos/go-papa/montanera-bbq.webp"
            },
            {
              "nombre": "La 21",
              "precio": "",
              "desc": "Papas, salchicha llanera, chorizo, carne desmechada, guacamole, salsa Go Papa y queso fundido.",
              "tamanos": [
                [
                  "Para 2",
                  "$51.900"
                ],
                [
                  "Grupal",
                  "$83.900"
                ]
              ],
              "foto": "fotos/go-papa/la-21.webp"
            },
            {
              "nombre": "Montañera",
              "precio": "",
              "desc": "Papas, salchicha llanera, costilla, maduro calado, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Para 2",
                  "$51.900"
                ],
                [
                  "Grupal",
                  "$82.900"
                ]
              ],
              "foto": "fotos/go-papa/montanera.webp"
            },
            {
              "nombre": "Chicken",
              "precio": "",
              "desc": "Papas, salchicha, queso, pollo, tocineta ahumada, maíz tierno y dulce y salsa Go Papa.",
              "tamanos": [
                [
                  "Individual",
                  "$31.900"
                ],
                [
                  "Para 2",
                  "$52.900"
                ],
                [
                  "Grupal",
                  "$83.900"
                ]
              ],
              "foto": "fotos/go-papa/chicken.webp"
            }
          ]
        },
        {
          "seccion": "Internacionales",
          "items": [
            {
              "nombre": "La Patrona",
              "precio": "",
              "desc": "Papas doradas, salchicha llanera, costilla BBQ, maíz, guacamole, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Individual",
                  "$32.900"
                ],
                [
                  "Para 2",
                  "$54.900"
                ],
                [
                  "Grupal",
                  "$94.900"
                ]
              ],
              "foto": "fotos/go-papa/la-patrona.webp"
            },
            {
              "nombre": "La Italiana",
              "precio": "",
              "desc": "Papas, salchicha llanera, salami, aderezo napolitano, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Para 2",
                  "$39.900"
                ]
              ],
              "foto": "fotos/go-papa/la-italiana.webp"
            },
            {
              "nombre": "Flamenca",
              "precio": "",
              "desc": "Papas doradas, salchicha llanera, chorizo español, jamón serrano, salsa brava con pimentón o paprika, queso fundido y salsa de la casa.",
              "tamanos": [
                [
                  "Para 2",
                  "$39.900"
                ]
              ],
              "foto": "fotos/go-papa/flamenca.webp"
            },
            {
              "nombre": "La Gringa",
              "precio": "",
              "desc": "Papas, salchicha llanera, carne desmechada, pico de gallo fresco, salsa roja picante, guacamole, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Para 2",
                  "$51.900"
                ],
                [
                  "Grupal",
                  "$81.900"
                ]
              ],
              "foto": "fotos/go-papa/la-gringa.webp"
            },
            {
              "nombre": "La Mexa",
              "precio": "",
              "desc": "Papas, salchicha llanera, carne desmechada, pico de gallo fresco, salsa roja picante, guacamole, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Para 2",
                  "$51.900"
                ],
                [
                  "Grupal",
                  "$81.900"
                ]
              ],
              "foto": "fotos/go-papa/la-mexa.webp"
            },
            {
              "nombre": "Hawaiana",
              "precio": "",
              "desc": "Papas, salchicha llanera, pollo, tocineta crocante, piña, queso fundido y salsa Go Papa.",
              "tamanos": [
                [
                  "Para 2",
                  "$51.900"
                ],
                [
                  "Grupal",
                  "$82.900"
                ]
              ],
              "foto": "fotos/go-papa/hawaiana.webp"
            }
          ]
        },
        {
          "seccion": "Menú infantil",
          "items": [
            {
              "nombre": "Menú infantil",
              "precio": "$25.900",
              "desc": "Papas fritas, salchicha llanera, nuggets de pollo y jugo Hit."
            }
          ]
        },
        {
          "seccion": "Adiciones",
          "items": [
            {
              "nombre": "Costilla BBQ (1 unidad)",
              "precio": "$10.000"
            },
            {
              "nombre": "Carne mechada",
              "precio": "$10.000"
            },
            {
              "nombre": "Costilla",
              "precio": "$10.000"
            },
            {
              "nombre": "Salchicha",
              "precio": "$10.000"
            },
            {
              "nombre": "Pollo",
              "precio": "$10.000"
            },
            {
              "nombre": "Queso fundido",
              "precio": "$10.000"
            },
            {
              "nombre": "Nuggets",
              "precio": "$10.000"
            },
            {
              "nombre": "Pulled pork",
              "precio": "$10.000"
            },
            {
              "nombre": "Chorizo",
              "precio": "$10.000"
            },
            {
              "nombre": "Chorizo español",
              "precio": "$10.000"
            },
            {
              "nombre": "Jamón serrano",
              "precio": "$10.000"
            },
            {
              "nombre": "Chicharrón",
              "precio": "$10.000"
            },
            {
              "nombre": "Tocineta",
              "precio": "$10.000"
            },
            {
              "nombre": "Salami",
              "precio": "$10.000"
            },
            {
              "nombre": "Papa",
              "precio": "$8.000"
            },
            {
              "nombre": "Piña calada",
              "precio": "$8.000"
            },
            {
              "nombre": "Pico de gallo",
              "precio": "$8.000"
            },
            {
              "nombre": "Guacamole",
              "precio": "$8.000"
            },
            {
              "nombre": "Maduro calado",
              "precio": "$8.000"
            },
            {
              "nombre": "Maicitos",
              "precio": "$8.000"
            },
            {
              "nombre": "Huevos de codorniz",
              "precio": "$8.000"
            },
            {
              "nombre": "Cebolla crispy",
              "precio": "$8.000"
            },
            {
              "nombre": "Aros de cebolla",
              "precio": "$8.000"
            }
          ]
        },
        {
          "seccion": "Pa’ tomar",
          "items": [
            {
              "nombre": "Agua",
              "precio": "$3.500"
            },
            {
              "nombre": "Soda",
              "precio": "$5.500"
            },
            {
              "nombre": "Hit 200 ml",
              "precio": "$3.000"
            },
            {
              "nombre": "Hit 400 ml",
              "precio": "$5.500"
            },
            {
              "nombre": "Hit familiar",
              "precio": "$9.000"
            },
            {
              "nombre": "Coca-Cola",
              "precio": "$5.000"
            },
            {
              "nombre": "Coca-Cola Zero",
              "precio": "$5.000"
            },
            {
              "nombre": "Coca-Cola 1,5 L",
              "precio": "$10.500"
            },
            {
              "nombre": "Postobón 1,5 L",
              "precio": "$8.500"
            },
            {
              "nombre": "Coca-Cola 3 L",
              "precio": "$16.000"
            },
            {
              "nombre": "Limonada de coco",
              "precio": "$12.000"
            },
            {
              "nombre": "Limonada cerezada",
              "precio": "$12.000"
            },
            {
              "nombre": "Limonada natural",
              "precio": "$10.000"
            },
            {
              "nombre": "Michelada Soda",
              "precio": "$8.000"
            },
            {
              "nombre": "Michelada Poker",
              "precio": "$8.000"
            },
            {
              "nombre": "Michelada Club",
              "precio": "$8.000"
            },
            {
              "nombre": "Michelada Corona",
              "precio": "$10.000"
            },
            {
              "nombre": "Jugos naturales: lulo, mora, mango, maracuyá o guanábana",
              "precio": "Consultar"
            }
          ]
        }
      ] },
    { id: "casa-del-perro", nombre: "La Casa del Perro", categoria: "Comidas rápidas", local: "M-06",
      ig: "lacasadelperropopayan", estado: "abierto", logo: "logos/casa-del-perro.webp", fondo: "#1e1c1d",
      carta: [
        {
          "seccion": "Perros",
          "items": [
            {
              "nombre": "Sencillo",
              "precio": "$15.000",
              "desc": "Salchicha americana, agridulce, queso, ripio."
            },
            {
              "nombre": "Perras",
              "precio": "$17.000",
              "desc": "Tocineta, carne desmechada, cebolla en salsa, queso, ripio."
            },
            {
              "nombre": "Sencillo especial",
              "precio": "$17.500",
              "desc": "Salchicha americana, ensalada de piña, queso, ripio."
            },
            {
              "nombre": "Choriperro",
              "precio": "$18.000",
              "desc": "Chorizo de cerdo, cebolla en salsa, tocineta, queso, ripio."
            },
            {
              "nombre": "Hawaiano",
              "precio": "$18.500",
              "desc": "Salchicha americana, piña, jamón, queso."
            },
            {
              "nombre": "Queso",
              "precio": "$18.500",
              "desc": "Salchicha americana, doble queso."
            },
            {
              "nombre": "Súper",
              "precio": "$22.500",
              "desc": "Salchicha americana, piña, cordero, jamón, queso."
            },
            {
              "nombre": "Tocineta",
              "precio": "$22.500",
              "desc": "Salchicha americana, piña, tocineta, queso."
            },
            {
              "nombre": "Pollo",
              "precio": "$23.000",
              "desc": "Salchicha americana, piña, pollo desmechado, queso."
            },
            {
              "nombre": "Cordero",
              "precio": "$23.000",
              "desc": "Salchicha americana, piña, cordero, queso."
            },
            {
              "nombre": "Jumbo",
              "precio": "$25.000",
              "desc": "Salchicha americana, ensalada de piña, tocineta, jamón, queso."
            },
            {
              "nombre": "Especial Casa del Perro",
              "precio": "$26.000",
              "desc": "Salchicha americana, ensalada de piña, jamón, cordero, tocineta, queso, ripio."
            },
            {
              "nombre": "Combo (lunes a viernes)",
              "precio": "$21.000",
              "desc": "Perro sencillo, papas, gaseosa mini o Hit cajita."
            }
          ]
        },
        {
          "seccion": "Hamburguesas",
          "items": [
            {
              "nombre": "Sencilla",
              "precio": "$16.500",
              "desc": "Carne, lechuga, tomate, cebolla, agridulce, jamón, queso."
            },
            {
              "nombre": "Especial",
              "precio": "$20.500",
              "desc": "Carne, lechuga, tomate, cebolla, agridulce, tocineta, jamón, queso."
            },
            {
              "nombre": "Hawaiana",
              "precio": "$21.500",
              "desc": "Carne, tocineta, lechuga, tomate, cebolla, agridulce, piña, jamón, queso."
            },
            {
              "nombre": "Pollo",
              "precio": "$23.500",
              "desc": "Hamburguesa de pollo apanada, tocineta, lechuga, tomate, cebolla, jamón, queso."
            },
            {
              "nombre": "Tóxica",
              "precio": "$26.500",
              "desc": "Carne, lechuga, tocineta, tomate, cebolla, maíz, queso."
            },
            {
              "nombre": "Caprichosa",
              "precio": "$26.500",
              "desc": "Carne, tocineta, lechuga, tomate, cebolla, madurito, queso."
            },
            {
              "nombre": "Coquette",
              "precio": "$26.500",
              "desc": "Carne, tocineta, lechuga, tomate, cebolla, aros de cebolla, queso."
            },
            {
              "nombre": "Doble carne",
              "precio": "$28.500",
              "desc": "Carne, tocineta, lechuga, tomate, cebolla, agridulce, jamón, queso (doble)."
            },
            {
              "nombre": "Súper especial",
              "precio": "$28.500",
              "desc": "Carne, pollo desmechado, tocineta, lechuga, tomate, cebolla, jamón, queso."
            },
            {
              "nombre": "Combo (lunes a viernes)",
              "precio": "$23.000",
              "desc": "Hamburguesa sencilla, papas, gaseosa mini o Hit cajita."
            }
          ]
        },
        {
          "seccion": "Ármala a tu gusto",
          "items": [
            {
              "nombre": "Carne de la casa",
              "precio": ""
            },
            {
              "nombre": "Carne smash",
              "precio": ""
            },
            {
              "nombre": "Dip de tocineta",
              "precio": ""
            },
            {
              "nombre": "Dip de pimentón",
              "precio": ""
            },
            {
              "nombre": "Dip de jalapeños",
              "precio": ""
            },
            {
              "nombre": "Queso doble crema",
              "precio": ""
            },
            {
              "nombre": "Queso cheddar",
              "precio": ""
            }
          ],
          "nota": "Opciones para armar su hamburguesa; pregunte el precio en el local."
        },
        {
          "seccion": "Pizzas",
          "items": [
            {
              "nombre": "Napolitana",
              "precio": "",
              "desc": "Tomate, orégano, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$30.000"
                ],
                [
                  "Grande",
                  "$50.000"
                ]
              ]
            },
            {
              "nombre": "Vegetariana",
              "precio": "",
              "desc": "Tomate, orégano, pimentón, champiñones, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$30.000"
                ],
                [
                  "Grande",
                  "$50.000"
                ]
              ]
            },
            {
              "nombre": "Hawaiana",
              "precio": "",
              "desc": "Jamón, piña, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$35.000"
                ],
                [
                  "Grande",
                  "$54.000"
                ]
              ]
            },
            {
              "nombre": "Peperoni",
              "precio": "",
              "desc": "Jamón, kabanos, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$35.000"
                ],
                [
                  "Grande",
                  "$54.000"
                ]
              ]
            },
            {
              "nombre": "Pollo champiñones",
              "precio": "",
              "desc": "Pollo, champiñones, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$35.000"
                ],
                [
                  "Grande",
                  "$54.000"
                ]
              ]
            },
            {
              "nombre": "Pollo jamón",
              "precio": "",
              "desc": "Pollo, jamón, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$35.000"
                ],
                [
                  "Grande",
                  "$54.000"
                ]
              ]
            },
            {
              "nombre": "Madurito tocineta",
              "precio": "",
              "desc": "Plátano maduro, tocineta, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$35.000"
                ],
                [
                  "Grande",
                  "$54.000"
                ]
              ]
            },
            {
              "nombre": "Maduro, maíz tierno",
              "precio": "",
              "desc": "Plátano maduro, maíz tierno, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$35.000"
                ],
                [
                  "Grande",
                  "$54.000"
                ]
              ]
            },
            {
              "nombre": "Especial del Perro",
              "precio": "",
              "desc": "Kabanos, piña, pollo, jamón, verduras, queso.",
              "tamanos": [
                [
                  "Mediana",
                  "$42.000"
                ],
                [
                  "Grande",
                  "$70.000"
                ]
              ]
            }
          ]
        },
        {
          "seccion": "Pizzas por porción",
          "items": [
            {
              "nombre": "Hawaiana",
              "precio": "$7.500",
              "desc": "Jamón, piña, queso."
            },
            {
              "nombre": "Peperoni",
              "precio": "$7.500",
              "desc": "Jamón, kabanos, queso."
            },
            {
              "nombre": "Pollo champiñones",
              "precio": "$7.500",
              "desc": "Pollo, champiñones, queso."
            }
          ]
        },
        {
          "seccion": "Papas a la francesa o en casco",
          "items": [
            {
              "nombre": "Porción",
              "precio": "$11.000",
              "desc": "Papas a la francesa o en casco."
            },
            {
              "nombre": "Salchipapa",
              "precio": "$12.000",
              "desc": "Papas a la francesa o en casco con salchicha."
            },
            {
              "nombre": "Papas con cordero",
              "precio": "$15.000",
              "desc": "Papas a la francesa o en casco con cordero."
            },
            {
              "nombre": "Salchipapa especial de la casa",
              "precio": "$23.000",
              "desc": "Papas a la francesa o en casco con salchicha, chorizo, maíz, queso."
            },
            {
              "nombre": "Salchiyuca especial de la casa",
              "precio": "$23.000",
              "desc": "Papas a la francesa, papas casco, yucas, trozos de pollo apanado, maíz, chorizo, salchicha, queso."
            },
            {
              "nombre": "Salchipapa súper especial de la casa",
              "precio": "$35.000",
              "desc": "Papas a la francesa o en casco con salchicha, maduro, chorizo, maíz, guacamole, pico de gallo, queso."
            }
          ]
        },
        {
          "seccion": "Más",
          "items": [
            {
              "nombre": "Porción de yuca",
              "precio": "$11.000",
              "desc": "Yucas fritas."
            },
            {
              "nombre": "Aros de cebolla",
              "precio": "$11.000",
              "desc": "Aros de cebolla apanados."
            },
            {
              "nombre": "Combo infantil",
              "precio": "$16.000",
              "desc": "Nuggets de pollo, papas, jugo Hit cajita."
            },
            {
              "nombre": "Desgranada mixta",
              "precio": "$24.000",
              "desc": "Pollo desgranado, chorizo, jamón, maíz tierno, ripio, queso, lechuga (opcional)."
            },
            {
              "nombre": "Ensalada de atún",
              "precio": "$15.000",
              "desc": "Cama de lechuga, atún, tomate, maíz tierno, queso, crutones de pan, vinagreta."
            },
            {
              "nombre": "Ensalada de pollo",
              "precio": "$15.000",
              "desc": "Cama de lechuga, pollo desmechado, tomate, piña, queso, crutones de pan, vinagreta."
            }
          ]
        },
        {
          "seccion": "Emparedados",
          "items": [
            {
              "nombre": "Vegetariano",
              "precio": "$15.000",
              "desc": "Tomate, piña, cebolla, pimentón, queso."
            },
            {
              "nombre": "Jamón y queso",
              "precio": "$17.000",
              "desc": "Jamón, queso."
            },
            {
              "nombre": "Hawaiano",
              "precio": "$19.000",
              "desc": "Jamón, queso, piña."
            },
            {
              "nombre": "Pollo",
              "precio": "$24.000",
              "desc": "Pollo desmechado, tomate, queso."
            },
            {
              "nombre": "Cordero",
              "precio": "$26.000",
              "desc": "Cordero, queso."
            },
            {
              "nombre": "Especial",
              "precio": "$28.000",
              "desc": "Jamón, cordero, tocineta, salami, queso."
            },
            {
              "nombre": "Especial Casa del Perro",
              "precio": "$32.000",
              "desc": "Jamón, cordero, tocineta, salami, pollo, queso."
            }
          ]
        },
        {
          "seccion": "Emparedados junior",
          "items": [
            {
              "nombre": "Vegetariano",
              "precio": "$12.000",
              "desc": "Tomate, piña, cebolla, pimentón, queso."
            },
            {
              "nombre": "Jamón y queso",
              "precio": "$13.500",
              "desc": "Jamón, queso."
            },
            {
              "nombre": "Hawaiano",
              "precio": "$15.000",
              "desc": "Jamón, queso, piña."
            },
            {
              "nombre": "Pollo",
              "precio": "$16.000",
              "desc": "Pollo desmechado, tomate, queso."
            },
            {
              "nombre": "Cordero",
              "precio": "$28.000",
              "desc": "Cordero, queso."
            },
            {
              "nombre": "Especial",
              "precio": "$19.000",
              "desc": "Jamón, cordero, tocineta, salami, queso."
            },
            {
              "nombre": "Especial Casa del Perro",
              "precio": "$22.000",
              "desc": "Jamón, cordero, tocineta, salami, pollo, queso."
            }
          ]
        },
        {
          "seccion": "Adiciones",
          "items": [
            {
              "nombre": "Piña",
              "precio": "$4.000"
            },
            {
              "nombre": "Verduras",
              "precio": "$4.000"
            },
            {
              "nombre": "Queso",
              "precio": "$4.500"
            },
            {
              "nombre": "Jamón",
              "precio": "$4.500"
            },
            {
              "nombre": "Carne",
              "precio": "$4.500"
            },
            {
              "nombre": "Tocineta",
              "precio": "$5.000"
            },
            {
              "nombre": "Maíz tierno",
              "precio": "$5.000"
            },
            {
              "nombre": "Champiñones",
              "precio": "$5.000"
            },
            {
              "nombre": "Carne desmechada",
              "precio": "$6.000"
            },
            {
              "nombre": "Cordero",
              "precio": "$6.000"
            },
            {
              "nombre": "Pollo",
              "precio": "$6.000"
            }
          ]
        },
        {
          "seccion": "Bebidas",
          "items": [
            {
              "nombre": "Gaseosa 400 ml",
              "precio": "$5.500"
            },
            {
              "nombre": "Gaseosa 1,5 L",
              "precio": "$9.000"
            },
            {
              "nombre": "Soda personal",
              "precio": "$4.500"
            },
            {
              "nombre": "Té limón / durazno",
              "precio": "$5.500"
            },
            {
              "nombre": "Botella de agua / gas",
              "precio": "$4.000"
            },
            {
              "nombre": "Hit 500 ml",
              "precio": "$5.500"
            },
            {
              "nombre": "Hit en caja 1 L",
              "precio": "$7.500"
            },
            {
              "nombre": "Limonada natural",
              "precio": "$8.000"
            },
            {
              "nombre": "Limonada de coco",
              "precio": "$11.000"
            },
            {
              "nombre": "Limonada cerezada",
              "precio": "$11.000"
            },
            {
              "nombre": "Limonada hierbabuena",
              "precio": "$11.000"
            },
            {
              "nombre": "Limonada de sandía",
              "precio": "$11.000"
            },
            {
              "nombre": "Jugos en agua (maracuyá, mango, mora, lulo)",
              "precio": "$8.000"
            },
            {
              "nombre": "Jugos en leche (maracuyá, mango, mora, lulo)",
              "precio": "$9.000"
            },
            {
              "nombre": "Malteada (Oreo, chocolate, fresa)",
              "precio": "$12.000"
            },
            {
              "nombre": "Sodas saborizadas (frutos rojos, naranja piña, maracuyá, hierbabuena)",
              "precio": "$12.000"
            }
          ]
        },
        {
          "seccion": "Cervezas",
          "items": [
            {
              "nombre": "Nacionales (Águila Light, Poker, Club Dorada)",
              "precio": "$8.000"
            },
            {
              "nombre": "Importadas (Heineken, Budweiser, Corona, Stella)",
              "precio": "$10.000"
            },
            {
              "nombre": "Michelada (sal y limón, sal pimienta, tajín)",
              "precio": "$3.000"
            }
          ]
        }
      ] }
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
    {nombre:"Baños",   x:664, y:512, w:166, h:135, etiqueta:true}   /* funcionan (Diego, 14-dic) */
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
