import bronzePatina from "@/assets/aprende-patina-bronce-new.png";
import sculpturePhoto from "@/assets/aprende-fotografiar-volumen-new.jpg";
import limitedEdition from "@/assets/aprende-ediciones-limitadas.jpg";
import investingSculpture from "@/assets/aprende-investing-sculpture.jpg";
import chillidaPortrait from "@/assets/artist-eduardo-chillida-real.jpg";
import jaumePlensaPortrait from "@/assets/aprende-jaume-plensa-julia.jpg";
import cristinaIglesiasPortrait from "@/assets/aprende-cristina-iglesias-puertas-prado.jpg";

export type AprendeBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "link"; label: string; to: string }
  | { type: "ol"; items: string[] }
  | { type: "ul"; items: string[] }
  | { type: "small"; text: string };

export interface AprendeArticle {
  slug: string;
  img: string;
  imgPosition?: string; // tailwind object-position class, defaults to object-bottom
  imageCredit?: string; // optional credit shown over the hero image, bottom-right
  imageCreditUrl?: string; // optional link target for the credit
  imageAlt?: string; // optional custom alt text for the hero image, defaults to the article title
  fecha: string;
  autor: string;
  featuredWorks: string[]; // work slugs
  featuredArtists: string[]; // artist names
  es: {
    tag: string;
    titulo: string;
    extracto: string;
    metaDescription?: string;
    tiempo: string;
    fechaLabel: string;
    body: AprendeBlock[];
  };
  en: {
    tag: string;
    titulo: string;
    extracto: string;
    metaDescription?: string;
    tiempo: string;
    fechaLabel: string;
    body: AprendeBlock[];
  };
}

export const APRENDE_ARTICLES: AprendeArticle[] = [
  {
    slug: "invertir-escultura-mercado",
    img: investingSculpture,
    imgPosition: "object-top",
    fecha: "2026-08-20",
    autor: "Ignia Editorial",
    featuredWorks: [],
    featuredArtists: ["Alba Costa", "Helena Vázquez", "Inés Ferrer"],
    es: {
      tag: "Para coleccionistas",
      titulo: "Invertir en escultura: qué hace que una pieza merezca ser tuya",
      extracto: "Qué le da valor a una escultura, cómo leer ediciones y procedencia, y cómo elegir una pieza que querrás conservar toda la vida.",
      metaDescription: "Qué le da valor a una escultura, cómo leer ediciones y procedencia, y cómo elegir una pieza que querrás conservar toda la vida.",
      tiempo: "7 min de lectura",
      fechaLabel: "20 de agosto de 2026",
      body: [
        { type: "p", text: "Imagina una sala con dos obras de arte. Una cuelga de la pared. La otra está de pie en el centro de la sala, y tú caminas a su alrededor. La luz cambia mientras te mueves. Ves su parte de atrás, su sombra, las marcas de las manos que la crearon." },
        { type: "p", text: "Ese es el poder de la escultura: no se queda en tu espacio, lo comparte contigo. Y para los coleccionistas que piensan a largo plazo, es una de las categorías más gratificantes de entender." },
        { type: "p", text: "Esta guía te muestra qué le da valor a una escultura, y qué debes mirar antes de comprar." },

        { type: "h2", text: "El mercado, en números claros" },
        { type: "p", text: "El mercado global del arte volvió a crecer en 2025. Las ventas subieron un 4%, hasta unos 59.600 millones de dólares, según el [Art Basel & UBS Art Market Report 2026](https://www.artbasel.com/stories/the-art-basel-and-ubs-global-art-market-report-2026), tras dos años de caída." },
        { type: "p", text: "El arte también ocupa un lugar cada vez mayor en la forma en que se gestiona el patrimonio. El [Deloitte Art & Finance Report 2025](https://www.deloitte.com/lu/en/services/financial-advisory/research/art-finance-report.html) estima que el arte y los objetos de colección en manos de las personas con mayor patrimonio del mundo pasaron de 2,17 billones de dólares en 2022 a 2,56 billones en 2024, y podrían alcanzar unos 3,47 billones hacia 2030. El mismo informe prevé que cerca de 1 billón de dólares en arte y objetos de colección pasen a la siguiente generación en la próxima década." },

        { type: "h2", text: "Dónde encaja la escultura" },
        { type: "p", text: "La escultura es un campo acotado: alrededor del 15% del valor del arte contemporáneo vendido en subasta, según [Artprice](https://artprice.com/artprice-reports/the-contemporary-art-market-report-2019/general-synopsis). Menos obras, más atención, y un mercado donde el conocimiento marca una diferencia real. Los coleccionistas que aprenden a leer una escultura eligen con confianza." },

        { type: "h2", text: "Qué le da valor a una escultura" },
        { type: "p", text: "No necesitas ser un experto. Necesitas saber qué mirar." },
        { type: "p", text: "El artista. Su formación, dónde ha expuesto, quién ha coleccionado su obra. Una carrera se construye pieza a pieza, y puedes seguirla. [Conoce a los escultores](https://igniainstitution.com/escultores)." },
        { type: "p", text: "Pieza única o edición. Una pieza única es la única que existe. Una edición es una pequeña serie de fundiciones del mismo molde, y cada una de ellas es un original. En bronce, lo habitual son ocho fundiciones numeradas más cuatro pruebas de artista, doce en total. Un número como 3/8 significa la tercera de ocho. EA o PA significa prueba de artista." },
        { type: "p", text: "Material y ejecución. Un bronce fundido a la cera perdida, un mármol tallado o una cerámica esmaltada llevan cada uno horas de trabajo especializado que se pueden ver." },
        { type: "p", text: "Estado de conservación. La pátina es la piel de un bronce: toma tiempo y química construirla, y nunca debería pulirse hasta eliminarla. Fíjate en grietas, reparaciones y una base estable." },
        { type: "p", text: "Procedencia. Quién la hizo, quién la ha tenido, dónde se ha expuesto. La procedencia es la biografía de la obra, y cada factura es una página de ella." },

        { type: "h2", text: "Cinco preguntas antes de comprar" },
        { type: "ol", items: [
          "¿Es una pieza única o parte de una edición? Si es una edición, ¿cuántas fundiciones existen y qué número tiene la tuya?",
          "¿Qué marcas lleva? Una firma, un número y, en el caso del bronce, el sello de la fundición. Suelen estar en la base.",
          "¿Qué documentos la acompañan? Un certificado, la factura y su historial de propietarios y exposiciones.",
          "¿Dónde va a vivir? Revisa sus dimensiones y su peso, si puede estar al aire libre, y si tu suelo o peana puede sostenerla.",
          "¿Qué incluye el precio? Impuestos, envío, seguro y, si hace falta, instalación.",
        ] },

        { type: "h2", text: "Lo que realmente significa invertir en arte" },
        { type: "p", text: "El arte es un tipo de activo distinto. No se negocia a diario, y su valor se construye con el tiempo, a través de la carrera del artista, la calidad de la obra y la solidez de su documentación. Por eso las mejores colecciones se construyen con criterio, no con prisa." },
        { type: "p", text: "El retorno más valioso es el que vives cada día: un objeto real, hecho por una persona real, que ves todos los días. Es también la razón por la que compran los nuevos coleccionistas. Según [Artlyst](https://artlyst.com/?p=196012), el 57% de los coleccionistas millennial y el 55% de la Generación Z dicen que apoyar a los artistas es su principal motivo." },
        { type: "p", text: "La regla del coleccionista es sencilla: elige la pieza que conservarías toda la vida." },

        { type: "h2", text: "Ignia Institution" },
        { type: "p", text: "Ignia Institution se dedica únicamente a la escultura. Cada obra se presenta con sus dimensiones y su peso, y en 3D cuando existe un modelo, para que puedas verla desde todos los lados antes de que llegue a tu casa." },
        { type: "p", text: "Antes de pagar, ves el precio completo: la obra con IVA, envío y seguro, y el plazo estimado de entrega." },
        { type: "p", text: "Cada obra lleva un certificado firmado por el artista y registrado en Ignia mediante blockchain. Es un registro permanente de lo que el artista declaró sobre la obra, y cuándo, y permanece con la obra si alguna vez cambia de manos." },

        { type: "h2", text: "Empieza mirando" },
        { type: "p", text: "Bronce, piedra, mármol, cerámica. Cada pieza con su ficha técnica, su certificado y su precio completo a la vista." },
        { type: "link", label: "Descubre la colección →", to: "/coleccion" },

        { type: "small", text: "Este artículo es solo informativo y no constituye asesoría financiera." },

        { type: "h2", text: "Fuentes" },
        { type: "ul", items: [
          "[Art Basel & UBS, The Art Basel and UBS Art Market Report 2026, Arts Economics](https://www.artbasel.com/stories/the-art-basel-and-ubs-global-art-market-report-2026)",
          "[Deloitte Private y ArtTactic, Art & Finance Report 2025](https://www.deloitte.com/lu/en/services/financial-advisory/research/art-finance-report.html)",
          "[Artprice, Contemporary Art Market Report](https://artprice.com/artprice-reports/the-contemporary-art-market-report-2019/general-synopsis)",
          "[Artlyst, the art market below $50,000](https://artlyst.com/?p=196012)",
        ] },
      ],
    },
    en: {
      tag: "For collectors",
      titulo: "Investing in Sculpture: What Makes a Piece Worth Owning",
      extracto: "What gives a sculpture its value, how to read editions and provenance, and how to choose a piece you'll want to own for life.",
      metaDescription: "What gives a sculpture its value, how to read editions and provenance, and how to choose a piece you'll want to own for life.",
      tiempo: "7 min read",
      fechaLabel: "August 20, 2026",
      body: [
        { type: "p", text: "Picture a room with two works of art in it. One hangs on the wall. The other stands in the middle of the room, and you walk around it. The light shifts as you move. You see its back, its shadow, the marks of the hands that made it." },
        { type: "p", text: "That is the power of sculpture: it doesn't sit in your space, it shares it. And for collectors who think long term, it is one of the most rewarding categories to understand." },
        { type: "p", text: "This guide shows you what gives a sculpture its value, and what to look for before you buy." },

        { type: "h2", text: "The market, in clear numbers" },
        { type: "p", text: "The global art market grew again in 2025. Sales rose 4% to an estimated $59.6 billion, according to the [Art Basel & UBS Art Market Report 2026](https://www.artbasel.com/stories/the-art-basel-and-ubs-global-art-market-report-2026), after two years of decline." },
        { type: "p", text: "Art also holds a growing place in how wealth is managed. [Deloitte's Art & Finance Report 2025](https://www.deloitte.com/lu/en/services/financial-advisory/research/art-finance-report.html) estimates that the art and collectibles held by the world's wealthiest individuals rose from $2.17 trillion in 2022 to $2.56 trillion in 2024, and could reach around $3.47 trillion by 2030. The same report expects close to $1 trillion in art and collectibles to pass to the next generation over the coming decade." },

        { type: "h2", text: "Where sculpture fits" },
        { type: "p", text: "Sculpture is a focused field: around 15% of the value of contemporary art sold at auction, according to [Artprice](https://artprice.com/artprice-reports/the-contemporary-art-market-report-2019/general-synopsis). Fewer works, closer attention, and a market where knowledge makes a real difference. Collectors who learn to read a sculpture choose with confidence." },

        { type: "h2", text: "What gives a sculpture its value" },
        { type: "p", text: "You don't need to be an expert. You need to know what to look at." },
        { type: "p", text: "The artist. Their training, where they've exhibited, who has collected their work. A career is built piece by piece, and you can follow it. [Meet the sculptors](https://igniainstitution.com/escultores)." },
        { type: "p", text: "Unique or edition. A unique piece is the only one in existence. An edition is a small series of casts from the same mould, and every one of them is an original. For bronze, the usual standard is eight numbered casts plus four artist's proofs, twelve in total. A number like 3/8 means the third of eight. EA or AP means artist's proof." },
        { type: "p", text: "Material and making. A bronze cast by the lost-wax method, a carved marble or a glazed ceramic each carry hours of skilled work you can see." },
        { type: "p", text: "Condition. Patina is the skin of a bronze: it takes time and chemistry to build, and it should never be polished away. Look for cracks, repairs and a stable base." },
        { type: "p", text: "Provenance. Who made it, who has owned it, where it has been shown. Provenance is the work's biography, and every invoice is a page of it." },

        { type: "h2", text: "Five questions to ask before you buy" },
        { type: "ol", items: [
          "Is it unique or part of an edition? If it's an edition, how many casts exist, and which number is yours?",
          "What marks does it carry? A signature, a number and, for bronze, the foundry stamp. They're usually on the base.",
          "What documents come with it? A certificate, the invoice, and its history of owners and exhibitions.",
          "Where will it live? Check its dimensions and weight, whether it can stand outdoors, and whether your floor or plinth can hold it.",
          "What does the price include? Taxes, shipping, insurance and, if needed, installation.",
        ] },

        { type: "h2", text: "What investing in art really means" },
        { type: "p", text: "Art is a different kind of asset. It isn't traded every day, and its value is built over time, through the artist's career, the quality of the work and the strength of its documentation. That's why the best collections are built with judgment, not haste." },
        { type: "p", text: "The most valuable return is the one you live with: a real object, made by a real person, that you see every day. It's also why new collectors buy. According to [Artlyst](https://artlyst.com/?p=196012), 57% of millennial collectors and 55% of Gen Z collectors say supporting artists is their main reason." },
        { type: "p", text: "The collector's rule is simple: choose the piece you would keep for life." },

        { type: "h2", text: "Ignia Institution" },
        { type: "p", text: "Ignia Institution is dedicated only to sculpture. Every work is presented with its dimensions and weight, and in 3D when a model exists, so you can see it from every side before it reaches your home." },
        { type: "p", text: "Before you pay, you see the full price: the work with VAT, shipping and insurance, and the estimated delivery time." },
        { type: "p", text: "Every work carries a certificate signed by the artist and registered at Ignia on blockchain. It is a permanent record of what the artist declared about the work, and when, and it stays with the work if it ever changes hands." },

        { type: "h2", text: "Start by looking" },
        { type: "p", text: "Bronze, stone, marble, ceramic. Every piece with its technical sheet, its certificate and its full price in view." },
        { type: "link", label: "Discover the collection →", to: "/coleccion" },

        { type: "small", text: "This article is for information only and does not constitute financial advice." },

        { type: "h2", text: "Sources" },
        { type: "ul", items: [
          "[Art Basel & UBS, The Art Basel and UBS Art Market Report 2026, Arts Economics](https://www.artbasel.com/stories/the-art-basel-and-ubs-global-art-market-report-2026)",
          "[Deloitte Private and ArtTactic, Art & Finance Report 2025](https://www.deloitte.com/lu/en/services/financial-advisory/research/art-finance-report.html)",
          "[Artprice, Contemporary Art Market Report](https://artprice.com/artprice-reports/the-contemporary-art-market-report-2019/general-synopsis)",
          "[Artlyst, the art market below $50,000](https://artlyst.com/?p=196012)",
        ] },
      ],
    },
  },
  {
    slug: "como-leer-patina-bronce",
    img: bronzePatina,
    fecha: "2026-05-20",
    autor: "Lucía Pardo",
    featuredWorks: ["torsion-i", "mujer-y-nino", "confluencia"],
    featuredArtists: ["Helena Vázquez", "Marcos Iriarte", "Carmen Aldea"],
    es: {
      tag: "Para coleccionistas",
      titulo: "Cómo leer la pátina de una pieza de bronce",
      extracto: "Una guía visual para entender la historia y la técnica detrás del color del bronce.",
      tiempo: "8 min de lectura",
      fechaLabel: "20 de mayo de 2026",
      body: [
        { type: "p", text: "La pátina es la piel del bronce. Antes incluso que la forma, es lo primero que el ojo registra al acercarse a una escultura." },
        { type: "p", text: "Aprender a leerla permite distinguir un trabajo cuidado de una pieza apresurada, una obra antigua de una reciente y, en algunos casos, identificar el taller donde se fundió." },

        { type: "h2", text: "Qué es exactamente una pátina" },
        { type: "p", text: "La pátina es la capa de óxido y compuestos químicos que se forma sobre la superficie del bronce. Puede aparecer de manera natural con el paso del tiempo o aplicarse deliberadamente con ácidos, sales y calor controlado." },
        { type: "p", text: "Las grandes instituciones, desde el Museo Nazionale Romano hasta el British Museum, conservan piezas cuya pátina es ya inseparable de su valor artístico. Eliminarla equivaldría a borrar parte de la obra." },

        { type: "h2", text: "Los colores y lo que cuentan" },
        { type: "p", text: "Una pátina marrón oscura suele indicar un bronce trabajado con sulfuro de potasio, una técnica clásica. Es estable, sobria y muy utilizada en escultura figurativa europea del siglo XX." },
        { type: "p", text: "Los verdes y azulados aparecen cuando intervienen cloruros y compuestos de cobre. Históricos en exteriores marinos, son hoy reinterpretados por escultores contemporáneos buscando un acento más antiguo." },
        { type: "p", text: "Los tonos rojizos y ocres requieren calor y nitrato férrico. Demandan pericia: un grado de más y el color se quema; un grado de menos y el bronce queda sin profundidad." },

        { type: "h2", text: "Pátina natural o aplicada" },
        { type: "p", text: "Una pieza expuesta décadas a la intemperie desarrolla pátinas no planificadas. En ferias como TEFAF Maastricht es frecuente ver bronces históricos con superficies que combinan ambos procesos." },
        { type: "p", text: "En la escultura contemporánea, en cambio, la pátina suele ser una decisión autoral. Forma parte del proyecto desde el principio y se documenta en el certificado de la obra." },

        { type: "h2", text: "Señales de un trabajo cuidado" },
        { type: "p", text: "Una pátina bien ejecutada presenta tonos modulados, no planos. Bajo luz oblicua se perciben pequeñas variaciones que indican un trabajo manual y atento." },
        { type: "p", text: "El paso del dedo (siempre con guantes) debería sentir una superficie sellada, no pegajosa. Una pieza recién patinada y mal protegida puede transferir residuos." },
        { type: "p", text: "Las zonas de relieve más expuestas, como aristas y bordes, suelen mostrar un ligero desgaste planificado. Es lo que los talleres llaman «realces»: un recurso que aporta profundidad." },

        { type: "h2", text: "Un ejemplo real" },
        { type: "p", text: "Les Fleurs du Mal, de Eric VANEL, es un buen punto de partida para entrenar el ojo: su pátina recorre desde el verdín brillante hasta el negro profundo sobre la misma pieza, exactamente el rango de tonos descrito arriba." },
        { type: "link", label: "Ver la obra →", to: "/obra/db-086fb0ec-c691-4c8d-92c3-f56545caa0b5" },

        { type: "h2", text: "Conservación básica" },
        { type: "p", text: "El bronce no necesita mantenimiento agresivo. Un paño de algodón seco y, ocasionalmente, una cera microcristalina son suficientes para una pieza de interior." },
        { type: "p", text: "Los manuales abiertos del Getty Conservation Institute, accesibles en línea, son una buena referencia para el coleccionista privado que quiera profundizar en cuidados específicos." },

        { type: "h2", text: "Una mirada entrenada" },
        { type: "p", text: "Leer pátinas es, sobre todo, una cuestión de tiempo. Visitar exposiciones de escultura en museos como el Reina Sofía o el Centre Pompidou entrena el ojo más que cualquier manual." },
        { type: "p", text: "Con el tiempo, el coleccionista distingue, casi sin pensarlo, entre un bronce honesto y uno que pretende parecer más de lo que es. Esa es, quizá, la mejor garantía antes de comprar." },
      ],
    },
    en: {
      tag: "For collectors",
      titulo: "How to read the patina of a bronze piece",
      extracto: "A visual guide to understanding the history and technique behind bronze color.",
      tiempo: "8 min read",
      fechaLabel: "May 20, 2026",
      body: [
        { type: "p", text: "Patina is the skin of bronze. Even before the form, it is the first thing the eye registers when approaching a sculpture." },
        { type: "p", text: "Learning to read it lets you distinguish careful work from a rushed piece, an antique from a recent one, and in some cases identify the foundry where it was cast." },

        { type: "h2", text: "What exactly is a patina" },
        { type: "p", text: "Patina is the layer of oxide and chemical compounds that forms on the surface of bronze. It can appear naturally over time or be applied deliberately with acids, salts and controlled heat." },
        { type: "p", text: "Major institutions, from the Museo Nazionale Romano to the British Museum, hold works whose patina is now inseparable from their artistic value. Removing it would be like erasing part of the work itself." },

        { type: "h2", text: "Colours and what they tell" },
        { type: "p", text: "A dark brown patina usually indicates bronze worked with potassium sulfide, a classic technique. It is stable, sober and widely used in twentieth-century European figurative sculpture." },
        { type: "p", text: "Greens and blues appear when chlorides and copper compounds intervene. Historically common in marine outdoor pieces, they are reinterpreted today by contemporary sculptors seeking an older accent." },
        { type: "p", text: "Reddish and ochre tones require heat and ferric nitrate. They demand expertise: one degree too much and the colour burns; one degree too little and the bronze lacks depth." },

        { type: "h2", text: "Natural or applied patina" },
        { type: "p", text: "A piece exposed to the elements for decades develops unplanned patinas. At fairs like TEFAF Maastricht it is common to see historical bronzes whose surfaces combine both processes." },
        { type: "p", text: "In contemporary sculpture, by contrast, patina is usually an authorial decision. It is part of the project from the beginning and is documented in the work's certificate." },

        { type: "h2", text: "Signs of careful work" },
        { type: "p", text: "A well-executed patina has modulated, not flat, tones. Under oblique light small variations appear that indicate attentive, manual work." },
        { type: "p", text: "Running a (gloved) finger across the surface should feel sealed, not sticky. A freshly patinated piece that is poorly protected can transfer residue." },
        { type: "p", text: "The most exposed relief areas, like ridges and edges, usually show a slight planned wear. Workshops call them «highlights»: a resource that adds depth." },

        { type: "h2", text: "A real example" },
        { type: "p", text: "Les Fleurs du Mal, by Eric VANEL, is a good piece to train the eye on: its patina runs from bright verdigris to deep black within the same work, exactly the range of tones described above." },
        { type: "link", label: "View the work →", to: "/obra/db-086fb0ec-c691-4c8d-92c3-f56545caa0b5" },

        { type: "h2", text: "Basic conservation" },
        { type: "p", text: "Bronze does not require aggressive maintenance. A dry cotton cloth and, occasionally, a microcrystalline wax are enough for an indoor piece." },
        { type: "p", text: "The open manuals of the Getty Conservation Institute, available online, are a good reference for the private collector who wants to go deeper into specific care." },

        { type: "h2", text: "A trained eye" },
        { type: "p", text: "Reading patinas is, above all, a matter of time. Visiting sculpture exhibitions at museums like the Reina Sofía or the Centre Pompidou trains the eye better than any manual." },
        { type: "p", text: "Over time, the collector distinguishes, almost without thinking, between an honest bronze and one that tries to look more than it is. That is, perhaps, the best guarantee before buying." },
      ],
    },
  },
  {
    slug: "fotografiar-escultura",
    img: sculpturePhoto,
    fecha: "2026-05-05",
    autor: "Marcos Iriarte",
    featuredWorks: ["pliegue-iii", "nervadura", "quietud-alabastro"],
    featuredArtists: ["Alba Costa", "Sofía Méndez", "Inés Ferrer"],
    es: {
      tag: "Para escultores",
      titulo: "Fotografiar escultura sin distorsionar el volumen",
      extracto: "Técnicas de luz y ángulo que capturan la profundidad real de una pieza.",
      tiempo: "12 min de lectura",
      fechaLabel: "5 de mayo de 2026",
      body: [
        { type: "p", text: "Fotografiar escultura es traducir tres dimensiones a dos sin que la pieza pierda su presencia. Es una tarea de precisión que decide buena parte de cómo se percibirá la obra en catálogos, ferias y plataformas digitales." },
        { type: "p", text: "Las grandes colecciones, desde el MoMA hasta la Tate, dedican equipos completos a este trabajo. Sus criterios son hoy una referencia para cualquier escultor que quiera documentar su obra con seriedad." },

        { type: "h2", text: "La luz como primer escultor" },
        { type: "p", text: "La iluminación define el volumen. Una luz frontal aplana la pieza; una luz lateral, en cambio, revela los planos y devuelve la profundidad real." },
        { type: "p", text: "El esquema clásico utiliza una luz principal a 45 grados, una luz de relleno suave en el lado opuesto y un contrafuego que separa la pieza del fondo. Es la base que utilizan los archivos fotográficos del Museo del Prado para piezas escultóricas." },

        { type: "h2", text: "Cuidar el fondo" },
        { type: "p", text: "Un fondo limpio es esencial. Gris neutro, blanco roto o un negro absoluto son las opciones más utilizadas en catalogación profesional." },
        { type: "p", text: "Evita texturas marcadas o degradados pronunciados. La pieza debe leerse con claridad, sin competir con el entorno." },

        { type: "h2", text: "El ángulo correcto" },
        { type: "p", text: "El error más común es fotografiar desde un punto demasiado bajo o demasiado alto. En general, la altura del eje principal de la pieza es la referencia más fiable." },
        { type: "p", text: "Para esculturas figurativas, la regla habitual es colocar la cámara a la altura del pecho o de la mirada. En piezas abstractas, conviene buscar el ángulo en el que la silueta es más reconocible." },

        { type: "h2", text: "La distancia focal" },
        { type: "p", text: "Los grandes angulares distorsionan los volúmenes. Una pieza fotografiada con un 24mm puede parecer estirada o pesada según el ángulo." },
        { type: "p", text: "Las focales recomendadas para escultura están entre 50mm y 85mm en formato completo. Reproducen la pieza con proporciones cercanas a las que percibe el ojo humano." },

        { type: "h2", text: "El detalle: una segunda lectura" },
        { type: "p", text: "Una buena documentación incluye, además del plano general, varias vistas: tres cuartos, perfil y planos de detalle de superficies, pátinas o cortes técnicos." },
        { type: "p", text: "Publicaciones como The Burlington Magazine o Apollo Magazine, especializadas en arte clásico y contemporáneo, suelen acompañar sus análisis con macrofotografías que revelan el trabajo del autor." },

        { type: "h2", text: "Color preciso, sin sobreedición" },
        { type: "p", text: "La fidelidad cromática es decisiva. Un bronce sobreeditado puede parecer un material distinto y un alabastro forzado puede perder su translucidez característica." },
        { type: "p", text: "Calibrar el monitor y trabajar con perfiles de color (sRGB para web, AdobeRGB para impresión) es un estándar mínimo. Las galerías que venden online dependen de ello para evitar devoluciones." },

        { type: "h2", text: "Fotografía y visualización 3D" },
        { type: "p", text: "La fotografía estática no compite con el modelo tridimensional; lo complementa. Plataformas que combinan ambas opciones permiten al coleccionista evaluar la pieza con un nivel de detalle inédito hace una década." },
        { type: "p", text: "El estándar emergente, especialmente en ferias como Art Basel, combina ficha técnica, fotografía profesional y vista 3D interactiva." },

        { type: "h2", text: "Un consejo final" },
        { type: "p", text: "Antes de subir cualquier imagen a una plataforma o enviar un PDF a una galería, conviene revisarla en distintos dispositivos. Lo que se ve bien en un monitor calibrado puede leerse muy distinto en un móvil." },
        { type: "p", text: "Fotografiar bien una escultura no la mejora, pero permite que llegue a su público en las mejores condiciones. Y, en un mercado cada vez más digital, esa diferencia puede ser decisiva." },
      ],
    },
    en: {
      tag: "For sculptors",
      titulo: "Photographing sculpture without distorting volume",
      extracto: "Light and angle techniques that capture the true depth of a piece.",
      tiempo: "12 min read",
      fechaLabel: "May 5, 2026",
      body: [
        { type: "p", text: "Photographing sculpture means translating three dimensions into two without the piece losing its presence. It is a task of precision that largely decides how the work will be perceived in catalogues, fairs and digital platforms." },
        { type: "p", text: "Major collections, from MoMA to Tate, devote entire teams to this work. Their criteria are today a reference for any sculptor who wants to document their work seriously." },

        { type: "h2", text: "Light as the first sculptor" },
        { type: "p", text: "Lighting defines volume. Frontal light flattens the piece; side light, by contrast, reveals planes and restores real depth." },
        { type: "p", text: "The classic scheme uses a key light at 45 degrees, a soft fill light on the opposite side and a back light that separates the piece from the background. It is the basis used by the photographic archives of the Museo del Prado for sculptural works." },

        { type: "h2", text: "Take care of the background" },
        { type: "p", text: "A clean background is essential. Neutral grey, off-white or absolute black are the most used options in professional cataloguing." },
        { type: "p", text: "Avoid pronounced textures or strong gradients. The piece must read clearly, without competing with its surroundings." },

        { type: "h2", text: "The right angle" },
        { type: "p", text: "The most common mistake is photographing from a point that is too low or too high. In general, the height of the piece's main axis is the most reliable reference." },
        { type: "p", text: "For figurative sculptures, the usual rule is to place the camera at chest or eye level. In abstract pieces, look for the angle in which the silhouette is most recognisable." },

        { type: "h2", text: "Focal length" },
        { type: "p", text: "Wide-angle lenses distort volumes. A piece shot with a 24mm can look stretched or heavy depending on the angle." },
        { type: "p", text: "Recommended focal lengths for sculpture sit between 50mm and 85mm on full frame. They render the piece with proportions close to those perceived by the human eye." },

        { type: "h2", text: "Detail: a second reading" },
        { type: "p", text: "Good documentation includes, besides the overall view, several angles: three-quarter, profile, and detail shots of surfaces, patinas or technical sections." },
        { type: "p", text: "Publications such as The Burlington Magazine or Apollo Magazine, specialised in classical and contemporary art, usually accompany their analysis with macro photography that reveals the author's work." },

        { type: "h2", text: "Accurate colour, no overediting" },
        { type: "p", text: "Colour fidelity is decisive. An over-edited bronze can look like a different material, and a forced alabaster can lose its characteristic translucency." },
        { type: "p", text: "Calibrating the monitor and working with colour profiles (sRGB for web, AdobeRGB for print) is a minimum standard. Galleries selling online rely on it to avoid returns." },

        { type: "h2", text: "Photography and 3D visualisation" },
        { type: "p", text: "Static photography does not compete with the three-dimensional model; it complements it. Platforms that combine both let collectors assess a piece with a level of detail unprecedented a decade ago." },
        { type: "p", text: "The emerging standard, especially at fairs like Art Basel, combines technical sheet, professional photography and interactive 3D view." },

        { type: "h2", text: "A final piece of advice" },
        { type: "p", text: "Before uploading any image to a platform or sending a PDF to a gallery, review it on different devices. What looks good on a calibrated monitor can read very differently on a phone." },
        { type: "p", text: "Photographing a sculpture well does not improve it, but it lets it reach its audience in the best conditions. And in an increasingly digital market, that difference can be decisive." },
      ],
    },
  },
  {
    slug: "ediciones-unicas-vs-limitadas",
    img: limitedEdition,
    fecha: "2026-04-18",
    autor: "Inés Ferrer",
    featuredWorks: ["vinculo", "efusion", "cuerpo-fosil"],
    featuredArtists: ["Tomás Vigo", "Lucía Pardo", "Ana Ruiz"],
    es: {
      tag: "Editorial",
      titulo: "Ediciones únicas vs ediciones limitadas en escultura",
      extracto: "Qué diferencia una obra original de una reproducción numerada y por qué importa.",
      tiempo: "6 min de lectura",
      fechaLabel: "18 de abril de 2026",
      body: [
        { type: "p", text: "Pocas confusiones generan más dudas a un coleccionista que la diferencia entre una pieza única y una edición limitada. Ambas son legítimas, pero responden a lógicas muy distintas." },
        { type: "p", text: "Entender esa diferencia es decisivo para evaluar el precio, la trayectoria de la obra y su recorrido futuro en el mercado secundario." },

        { type: "h2", text: "Qué es una pieza única" },
        { type: "p", text: "Una pieza única es aquella de la que sólo existe un ejemplar. El artista no contempla repeticiones y cualquier reproducción posterior se considera distinta de la original." },
        { type: "p", text: "Casas de subastas como Christie's o Sotheby's distinguen claramente este formato en sus catálogos, donde aparece como «unique» o «pièce unique»." },
        { type: "p", text: "Forsaken Son, de Maudie Brady, es un ejemplo real de pieza única: un solo ejemplar en bronce, sin tirada posterior." },
        { type: "link", label: "Ver la obra →", to: "/obra/db-ca81d9a7-eac1-449d-9ae5-e778ae0ab0b4" },

        { type: "h2", text: "Qué es una edición limitada" },
        { type: "p", text: "Una edición limitada es un grupo cerrado y numerado de ejemplares producidos a partir del mismo molde o modelo. La numeración (por ejemplo, 2/8) indica posición sobre el total." },
        { type: "p", text: "Las ediciones cortas, entre 3 y 8 ejemplares, suelen considerarse de coleccionismo riguroso. Las más amplias, de 30 o más, pertenecen al terreno del múltiple o la obra editada." },

        { type: "h2", text: "Las pruebas de artista" },
        { type: "p", text: "Junto a los ejemplares numerados pueden existir pruebas de artista (AP) y, en algunos casos, pruebas de fundición. Son ejemplares destinados al taller o a usos personales del autor." },
        { type: "p", text: "Como regla general, las pruebas no deberían superar el 20% del total de la edición. Una proporción más alta tiende a percibirse como una expansión encubierta del tiraje." },

        { type: "h2", text: "Por qué importa el formato" },
        { type: "p", text: "El formato afecta directamente al precio. Una pieza única suele valer entre dos y tres veces más que el primer ejemplar de una edición equivalente." },
        { type: "p", text: "También afecta a la circulación: las piezas únicas son más difíciles de comparar en el mercado secundario, mientras que las ediciones permiten establecer precios de referencia. Bases de datos como Artnet o Artprice trabajan con estos criterios." },

        { type: "h2", text: "Documentación imprescindible" },
        { type: "p", text: "Independientemente del formato, toda obra debe ir acompañada de un certificado del artista o de su estudio. Debe incluir título, año, técnica, dimensiones, edición y firma." },
        { type: "p", text: "Plataformas como Verisart están introduciendo certificados digitales con trazabilidad sobre blockchain, un estándar emergente que coexiste con la documentación tradicional." },

        { type: "h2", text: "Qué elegir como coleccionista" },
        { type: "p", text: "No hay una respuesta única. Las piezas únicas suelen ofrecer mayor singularidad y revalorización potencial; las ediciones permiten acceder a artistas consolidados con presupuestos más ajustados." },
        { type: "p", text: "El consejo más extendido en el coleccionismo institucional es claro: comprar siempre la mejor pieza posible dentro del presupuesto disponible, sin obsesionarse con el formato." },
      ],
    },
    en: {
      tag: "Editorial",
      titulo: "Unique vs limited editions in sculpture",
      extracto: "What sets an original work apart from a numbered reproduction and why it matters.",
      tiempo: "6 min read",
      fechaLabel: "April 18, 2026",
      body: [
        { type: "p", text: "Few confusions cause more doubt to a collector than the difference between a unique piece and a limited edition. Both are legitimate, but they respond to very different logics." },
        { type: "p", text: "Understanding that difference is decisive for evaluating price, the work's trajectory and its future path on the secondary market." },

        { type: "h2", text: "What a unique piece is" },
        { type: "p", text: "A unique piece is one of which only a single example exists. The artist does not plan repetitions and any later reproduction is considered different from the original." },
        { type: "p", text: "Auction houses such as Christie's or Sotheby's clearly distinguish this format in their catalogues, where it appears as «unique» or «pièce unique»." },
        { type: "p", text: "Forsaken Son, by Maudie Brady, is a real example of a unique piece: a single bronze cast, with no later run." },
        { type: "link", label: "View the work →", to: "/obra/db-ca81d9a7-eac1-449d-9ae5-e778ae0ab0b4" },

        { type: "h2", text: "What a limited edition is" },
        { type: "p", text: "A limited edition is a closed, numbered group of examples produced from the same mould or model. The numbering (for example, 2/8) indicates the position within the total." },
        { type: "p", text: "Short editions, between 3 and 8 examples, are usually considered rigorous collecting. Larger ones, of 30 or more, belong to the field of multiples or edited work." },

        { type: "h2", text: "Artist's proofs" },
        { type: "p", text: "Alongside the numbered examples there may be artist's proofs (AP) and, in some cases, foundry proofs. These are intended for the studio or for the author's personal use." },
        { type: "p", text: "As a general rule, proofs should not exceed 20% of the total edition. A higher ratio is usually perceived as a disguised expansion of the run." },

        { type: "h2", text: "Why format matters" },
        { type: "p", text: "Format affects price directly. A unique piece usually sells for between two and three times the first example of an equivalent edition." },
        { type: "p", text: "It also affects circulation: unique pieces are harder to compare on the secondary market, while editions allow reference prices to be established. Databases such as Artnet or Artprice work with these criteria." },

        { type: "h2", text: "Essential documentation" },
        { type: "p", text: "Regardless of format, every work must come with a certificate from the artist or their studio. It should include title, year, technique, dimensions, edition and signature." },
        { type: "p", text: "Platforms like Verisart are introducing digital certificates with blockchain traceability, an emerging standard that coexists with traditional documentation." },

        { type: "h2", text: "What to choose as a collector" },
        { type: "p", text: "There is no single answer. Unique pieces usually offer greater singularity and potential revaluation; editions allow access to established artists with tighter budgets." },
        { type: "p", text: "The most widespread advice in institutional collecting is clear: always buy the best possible piece within the available budget, without becoming obsessed with format." },
      ],
    },
  },
  {
    slug: "chillida-espacio-hierro-vacio",
    img: chillidaPortrait,
    imgPosition: "object-[center_-150px]",
    fecha: "2026-07-10",
    autor: "Ignia Editorial",
    featuredWorks: ["vertigo"],
    featuredArtists: ["Jaume Plensa", "Diego Lara", "Cristina Iglesias"],
    es: {
      tag: "Maestros de la escultura",
      titulo: "Eduardo Chillida: el escultor que dio forma al vacío",
      extracto: "El escultor vasco que convirtió el hierro y el vacío en lenguaje universal.",
      tiempo: "9 min de lectura",
      fechaLabel: "10 de julio de 2026",
      body: [
        { type: "p", text: "Pocos escultores del siglo XX han condicionado tanto la mirada contemporánea como Eduardo Chillida (San Sebastián, 1924–2002). Su obra sigue apareciendo cada temporada en subastas, ferias y monográficos, y su nombre es probablemente el más buscado hoy cuando se habla de escultura española en museos internacionales." },
        { type: "p", text: "Entender por qué Chillida sigue siendo tan influyente exige mirar más allá del hierro forjado. Su verdadera aportación fue conceptual: convertir el espacio vacío, el hueco, en materia escultórica de pleno derecho." },

        { type: "h2", text: "Del hierro forjado de Hernani al Peine del Viento" },
        { type: "p", text: "Chillida empezó estudiando arquitectura en Madrid, un detalle que marcará toda su obra. Abandona los estudios en 1947 y se traslada a París, donde experimenta con el yeso y la figura antes de dar el giro decisivo de vuelta al País Vasco." },
        { type: "p", text: "En 1951, tras instalarse cerca de Hernani, comienza a trabajar el hierro en la fragua del herrero Manuel Illarramendi. Es un cambio radical: abandona el modelado en positivo para forjar la materia en caliente, un gesto físico que enlaza con la tradición vasca del hierro y que dará lugar a piezas como «Ilarik» (1951), su primera escultura abstracta en hierro." },
        { type: "p", text: "El salto a la obra pública llega con «Peine del Viento XV» (1977), instalado en el extremo occidental de la bahía de La Concha en San Sebastián. Es una obra colaborativa con el arquitecto Luis Peña Ganchegui y probablemente la escultura pública más fotografiada del norte de España." },

        { type: "h2", text: "El vacío como escultura" },
        { type: "p", text: "«Yo no esculpo el hierro, esculpo el espacio», resumía Chillida. La idea no es retórica. En sus piezas de acero forjado, los brazos, curvas y planos organizan un vacío interior que se comporta como si tuviera densidad propia." },
        { type: "p", text: "Esa intuición dialoga directamente con el ensayo «Die Kunst und der Raum» (1969), que Martin Heidegger escribió junto al propio Chillida. El texto, hoy referencia obligatoria en cualquier programa de escultura, plantea que el arte no ocupa el espacio: lo instaura." },
        { type: "p", text: "Esta lectura del vacío ha influido en generaciones enteras de escultores contemporáneos. Nombres como Jaume Plensa, Cristina Iglesias o Susana Solano han reconocido explícitamente el precedente chillidiano al construir piezas en las que el interior importa tanto como la envolvente." },

        { type: "h2", text: "Chillida Leku: caminar la obra" },
        { type: "p", text: "En el año 2000 abrió sus puertas Chillida Leku, un caserío del siglo XVI rehabilitado en Hernani rodeado de once hectáreas de bosque. Es probablemente el mejor lugar del mundo para entender su obra: cuarenta piezas monumentales dialogan con hayas, robles y magnolios, sin pedestales innecesarios." },
        { type: "p", text: "Tras un cierre temporal, el museo reabrió en 2019 bajo gestión conjunta con Hauser & Wirth. La información oficial de visitas y colección está disponible en museochillidaleku.com, referencia obligada para cualquier viaje escultórico al norte de España." },
        { type: "p", text: "Caminar por Chillida Leku enseña algo que ninguna fotografía transmite: la escala relativa. Piezas como «Buscando la luz» revelan su verdadera dimensión sólo cuando el visitante rodea la obra y siente cómo la luz atraviesa los huecos de acero corten." },

        { type: "h2", text: "Obra pública que redefinió ciudades" },
        { type: "p", text: "Chillida es hoy uno de los escultores europeos con más obra pública en emplazamiento. El «Peine del Viento» en San Sebastián, el «Elogio del Horizonte» (1990) en el cerro de Santa Catalina en Gijón, «Berlin» (2000) frente a la Cancillería Federal alemana o «Topos V» en la Colección Würth son ejemplos de piezas que reorganizaron sus entornos urbanos." },
        { type: "p", text: "Las principales colecciones institucionales que conservan su obra son el Museo Reina Sofía (Madrid), el Guggenheim Bilbao, la Fundación Botín (Santander), la Tate en Londres, el MoMA de Nueva York y la Menil Collection en Houston. Consultar sus catálogos en línea es la vía más rápida para trazar una cronología completa de su producción." },
        { type: "p", text: "Su proyecto más ambicioso, «Tindaya» ,un vaciado monumental en el interior de una montaña sagrada en Fuerteventura,, nunca llegó a ejecutarse. Sigue siendo, sin embargo, uno de los ejercicios teóricos más comentados de la escultura contemporánea sobre la relación entre paisaje, hueco y monumento." },

        { type: "h2", text: "Materiales: hierro, acero corten, hormigón, alabastro" },
        { type: "p", text: "Aunque el imaginario colectivo asocia a Chillida con el hierro, su obra recorre una gama material amplia. El acero corten aparece a partir de los años setenta y le permite escalas monumentales imposibles de forjar a mano; su óxido rojizo estable es hoy indisociable de su lenguaje." },
        { type: "p", text: "El hormigón sostiene piezas como el «Elogio del Horizonte» y responde a una lógica constructiva: masa, gravedad, permanencia. En el otro extremo, la serie «Lurra» explora el barro cocido, más íntimo, casi doméstico." },
        { type: "p", text: "El alabastro, presente en obras como «Homenaje a Kandinsky» (1965), introduce la luz como material. La translucidez de la piedra convierte el hueco interior en cámara luminosa, otra manera de esculpir el espacio." },

        { type: "h2", text: "Lo que Chillida enseña al coleccionista contemporáneo" },
        { type: "p", text: "Para un coleccionista de escultura, Chillida es la mejor escuela sobre tres criterios: escala, gravedad y hueco. Aprender a leer estos tres elementos en una pieza actual es, en buena medida, aprender a leer la herencia chillidiana." },
        { type: "p", text: "El mercado secundario de su obra es sólido y con precios muy estratificados. Las series de grabados y los múltiples en gres o hierro pequeño abren la puerta a coleccionismo joven; las piezas monumentales y los dibujos únicos aparecen en subastas de referencia en Christie's, Sotheby's y Phillips." },
        { type: "p", text: "Antes de comprar, la recomendación institucional es clara: visitar Chillida Leku, el Museo Reina Sofía y la Fundación Botín. Entrenar el ojo con la obra original es la mejor garantía frente a un mercado con abundantes reproducciones no autorizadas." },

        { type: "h2", text: "Una vigencia que crece" },
        { type: "p", text: "Más de veinte años después de su muerte, la influencia de Chillida no ha hecho más que crecer. Su vocabulario ,el hueco, la escala habitable, la gravedad como forma, es hoy patrimonio común de la escultura española contemporánea." },
        { type: "p", text: "Comprender a Chillida no es sólo repasar biografía: es aprender a mirar cualquier escultura moderna con más profundidad. Por eso sigue siendo una lectura imprescindible para escultores, coleccionistas y cualquiera que se acerque al oficio con seriedad." },
      ],
    },
    en: {
      tag: "Sculpture masters",
      titulo: "Eduardo Chillida: the sculptor who gave form to emptiness",
      extracto: "The Basque sculptor who turned iron and the void into a universal language.",
      tiempo: "9 min read",
      fechaLabel: "July 10, 2026",
      body: [
        { type: "p", text: "Few 20th-century sculptors have shaped the contemporary eye as decisively as Eduardo Chillida (San Sebastián, 1924–2002). His work resurfaces every season in auctions, fairs and monographs, and his name is probably the most searched today when Spanish sculpture appears in international museums." },
        { type: "p", text: "Understanding why Chillida remains so influential means looking beyond forged iron. His true contribution was conceptual: turning empty space, the void, into fully-fledged sculptural material." },

        { type: "h2", text: "From the forge of Hernani to the Wind Comb" },
        { type: "p", text: "Chillida began studying architecture in Madrid, a detail that would mark all his later work. He dropped out in 1947 and moved to Paris, where he experimented with plaster and figure before making the decisive return to the Basque Country." },
        { type: "p", text: "In 1951, after settling near Hernani, he began working iron at the forge of blacksmith Manuel Illarramendi. It was a radical shift: he abandoned additive modelling to forge material while hot, a physical gesture linked to the Basque iron tradition and one that gave birth to «Ilarik» (1951), his first abstract iron sculpture." },
        { type: "p", text: "The leap into public work came with «Peine del Viento XV» (1977), installed at the western end of La Concha bay in San Sebastián. It is a collaborative work with architect Luis Peña Ganchegui and probably the most photographed public sculpture in northern Spain." },

        { type: "h2", text: "The void as sculpture" },
        { type: "p", text: "«I do not sculpt iron, I sculpt space», Chillida used to say. The idea is not rhetorical. In his forged-steel pieces, arms, curves and planes organise an inner void that behaves as if it had its own density." },
        { type: "p", text: "That intuition dialogues directly with the essay «Die Kunst und der Raum» (1969), which Martin Heidegger wrote alongside Chillida himself. The text, now required reading in any sculpture programme, argues that art does not occupy space: it institutes it." },
        { type: "p", text: "This reading of the void has shaped whole generations of contemporary sculptors. Names such as Jaume Plensa, Cristina Iglesias and Susana Solano have explicitly acknowledged the Chillidian precedent when building pieces in which the interior matters as much as the outer skin." },

        { type: "h2", text: "Chillida Leku: walking the work" },
        { type: "p", text: "In 2000, Chillida Leku opened its doors: a restored 16th-century farmhouse in Hernani set within eleven hectares of woodland. It is probably the best place in the world to understand his work: forty monumental pieces in dialogue with beeches, oaks and magnolias, without unnecessary pedestals." },
        { type: "p", text: "After a temporary closure, the museum reopened in 2019 under joint management with Hauser & Wirth. Official visiting and collection information is available at museochillidaleku.com, an essential reference for any sculpture trip to northern Spain." },
        { type: "p", text: "Walking through Chillida Leku teaches something no photograph conveys: relative scale. Pieces like «Buscando la luz» reveal their true dimensions only when the visitor circles the work and feels light pass through the corten-steel voids." },

        { type: "h2", text: "Public work that redefined cities" },
        { type: "p", text: "Chillida is today one of the European sculptors with the most in-situ public work. «Peine del Viento» in San Sebastián, «Elogio del Horizonte» (1990) on the Santa Catalina hill in Gijón, «Berlin» (2000) in front of the German Federal Chancellery, and «Topos V» in the Würth Collection are examples of pieces that reorganised their urban environments." },
        { type: "p", text: "The main institutional collections holding his work are the Museo Reina Sofía (Madrid), Guggenheim Bilbao, Fundación Botín (Santander), Tate in London, MoMA in New York and the Menil Collection in Houston. Their online catalogues are the fastest way to trace a full chronology of his production." },
        { type: "p", text: "His most ambitious project, «Tindaya», a monumental hollowing of a sacred mountain in Fuerteventura, was never executed. It remains, however, one of the most discussed theoretical exercises in contemporary sculpture on the relationship between landscape, void and monument." },

        { type: "h2", text: "Materials: iron, corten steel, concrete, alabaster" },
        { type: "p", text: "Although the collective imagination associates Chillida with iron, his output spans a wide material range. Corten steel appears from the 1970s onward, enabling monumental scales impossible to forge by hand; its stable red oxide is today inseparable from his language." },
        { type: "p", text: "Concrete supports works like «Elogio del Horizonte» and responds to a constructive logic: mass, gravity, permanence. At the other end, the «Lurra» series explores fired clay, more intimate, almost domestic." },
        { type: "p", text: "Alabaster, present in works such as «Homenaje a Kandinsky» (1965), introduces light as material. The stone's translucency turns the inner void into a luminous chamber, another way of sculpting space." },

        { type: "h2", text: "What Chillida teaches the contemporary collector" },
        { type: "p", text: "For a sculpture collector, Chillida is the best school on three criteria: scale, gravity and void. Learning to read these three elements in a current piece is, largely, learning to read Chillidian heritage." },
        { type: "p", text: "His secondary market is solid and highly stratified. Print series and small multiples in stoneware or iron open the door to younger collecting; monumental pieces and unique drawings appear at reference auctions at Christie's, Sotheby's and Phillips." },
        { type: "p", text: "Before buying, the institutional recommendation is clear: visit Chillida Leku, the Museo Reina Sofía and Fundación Botín. Training the eye with the original work is the best safeguard in a market with abundant unauthorised reproductions." },

        { type: "h2", text: "A relevance that keeps growing" },
        { type: "p", text: "More than twenty years after his death, Chillida's influence has only grown. His vocabulary, the void, the inhabitable scale, gravity as form, is today common heritage of contemporary Spanish sculpture." },
        { type: "p", text: "Understanding Chillida is not just reviewing a biography: it is learning to look at any modern sculpture more deeply. That is why he remains essential reading for sculptors, collectors and anyone approaching the craft seriously." },
      ],
    },
  },
  {
    slug: "jaume-plensa",
    img: jaumePlensaPortrait,
    imageCredit: "Photo: Javier Perez Montes, CC BY-SA 4.0",
    imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Julia_de_Jaume_Plensa_-_Plaza_de_Colon_-_Madrid_04.jpg",
    imageAlt: "Julia, a monumental white head by Jaume Plensa in Plaza de Colón, Madrid",
    fecha: "2026-10-09",
    autor: "Ignia Institution",
    featuredWorks: [],
    featuredArtists: ["Pablo Reyes", "Alba Costa", "Inés Ferrer"],
    es: {
      tag: "Escultores que debes conocer",
      titulo: "Jaume Plensa: el rostro como lugar",
      extracto: "Barcelona, 1955. Cuatro décadas construyendo rostros monumentales que convierten el silencio en escultura.",
      tiempo: "3 min de lectura",
      fechaLabel: "9 de octubre de 2026",
      body: [
        { type: "p", text: "Nacido en Barcelona en 1955, Jaume Plensa lleva más de cuatro décadas preguntándose cómo puede una escultura contener el silencio. Su respuesta es casi siempre un rostro." },

        { type: "h2", text: "La cabeza como paisaje" },
        { type: "p", text: "Sus obras más conocidas son cabezas monumentales, a menudo de mujeres jóvenes con los ojos cerrados. Se estiran y se estrechan hasta parecer pertenecer más a un sueño que a un retrato. De pie frente a una de ellas, el espectador ralentiza el paso. Una de sus exposiciones se tituló Every Face Is a Place, y sus esculturas tratan el rostro exactamente así: como un lugar donde detenerse y mirar hacia dentro." },

        { type: "h2", text: "Escultura en el espacio público" },
        { type: "p", text: "Crown Fountain (2004), en el Millennium Park de Chicago, convirtió los rostros de los vecinos de la ciudad en una plaza donde la gente se reúne y los niños juegan en el agua. En Madrid, Julia vigila la Plaza de Colón desde 2018: una cabeza blanca de doce metros que cambia con la luz del día." },

        { type: "h2", text: "Palabras que construyen un cuerpo" },
        { type: "p", text: "Plensa también construye figuras a partir de letras. Caracteres de distintos alfabetos se unen para formar el contorno de un cuerpo sentado, dejado abierto para que los visitantes puedan entrar y ver la ciudad a través del lenguaje." },

        { type: "h2", text: "Por qué importa a los coleccionistas" },
        { type: "p", text: "Su obra muestra lo que la escultura hace y ninguna imagen puede: comparte tu espacio y pide tu tiempo. Plensa recibió el Premio Nacional de Artes Plásticas de España en 2012 y el Premio Velázquez en 2013." },

        { type: "p", text: "Ignia Learn es editorial. Ignia no representa a este artista ni ofrece su obra." },
      ],
    },
    en: {
      tag: "Sculptors to know",
      titulo: "Jaume Plensa: the Face as a Place",
      extracto: "Barcelona, 1955. Four decades building monumental faces that turn silence into sculpture.",
      tiempo: "3 min read",
      fechaLabel: "October 9, 2026",
      body: [
        { type: "p", text: "Born in Barcelona in 1955, Jaume Plensa has spent more than four decades asking how a sculpture can hold silence. His answer is almost always a face." },

        { type: "h2", text: "The head as landscape" },
        { type: "p", text: "His best known works are monumental heads, often of young women with their eyes closed. They are stretched and narrowed until they seem to belong to a dream more than to a portrait. Standing in front of one, the viewer slows down. One of his exhibitions was titled Every Face Is a Place, and his sculptures treat a face exactly that way: as somewhere to stop and look inward." },

        { type: "h2", text: "Sculpture in public space" },
        { type: "p", text: "Crown Fountain (2004), in Chicago's Millennium Park, turned the faces of the city's residents into a square where people gather and children play in the water. In Madrid, Julia has watched over Plaza de Colón since 2018, a white head twelve metres high that changes with the light of the day." },

        { type: "h2", text: "Words that make a body" },
        { type: "p", text: "Plensa also builds figures out of letters. Characters from different alphabets are joined into the outline of a seated body, left open so that visitors can step inside and see the city through language." },

        { type: "h2", text: "Why he matters to collectors" },
        { type: "p", text: "His work shows what sculpture does that no image can: it shares your space and asks for your time. Plensa received Spain's National Prize for Fine Art in 2012 and the Velázquez Prize in 2013." },

        { type: "p", text: "Ignia Learn is editorial. Ignia does not represent this artist or offer their work." },
      ],
    },
  },
  {
    slug: "cristina-iglesias",
    img: cristinaIglesiasPortrait,
    imageCredit: "Photo: Jacinta Lluch Valero, CC BY-SA 2.0",
    imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Texturas_de_las_puertas-_Cubo_Moneo_-_Museo_Nacional_del_Prado_-_Madrid.jpg",
    imageAlt: "Detail of the bronze doors by Cristina Iglesias at the Museo del Prado, Madrid",
    fecha: "2026-10-09",
    autor: "Ignia Institution",
    featuredWorks: [],
    featuredArtists: ["Carmen Aldea", "Tomás Vigo", "Sofía Méndez"],
    es: {
      tag: "Escultores que debes conocer",
      titulo: "Cristina Iglesias: la escultura como umbral",
      extracto: "San Sebastián, 1956. Arquitectura, agua y bronce convertidos en umbrales que se atraviesan, no se rodean.",
      tiempo: "3 min de lectura",
      fechaLabel: "9 de octubre de 2026",
      body: [
        { type: "p", text: "Nacida en San Sebastián en 1956, Cristina Iglesias construye lugares en vez de objetos. Sus esculturas no se rodean: se atraviesan." },

        { type: "h2", text: "Entre la arquitectura y la naturaleza" },
        { type: "p", text: "Su obra une bronce, acero, vidrio, alabastro y agua. Los muros se funden con la huella de hojas y raíces, y las celosías tejidas con texto filtran la luz como un enrejado. En sus manos, la línea entre un edificio y un paisaje deja de estar clara." },

        { type: "h2", text: "El agua como material" },
        { type: "p", text: "El agua recorre buena parte de su obra. Deep Fountain (2006), frente al Museo Real de Bellas Artes de Amberes, se llena y se vacía sobre un lecho de bronce fundido. Tres Aguas (2014) sigue el curso del agua por tres emplazamientos de Toledo. Hondalea (2021) talla un fondo marino de bronce dentro del faro de la isla de Santa Clara, en la bahía de su ciudad natal." },

        { type: "h2", text: "Una puerta para el Prado" },
        { type: "p", text: "En 2007 realizó las puertas de bronce para la ampliación del Museo del Prado en Madrid. Se leen como un muro de vegetación fundida, y convierten una entrada en una obra que se atraviesa." },

        { type: "h2", text: "Por qué importa a los coleccionistas" },
        { type: "p", text: "Iglesias demuestra que la escultura puede ser una experiencia del espacio tanto como un objeto, algo que se recuerda con todo el cuerpo. Recibió el Premio Nacional de Artes Plásticas de España en 1999." },

        { type: "p", text: "Ignia Learn es editorial. Ignia no representa a este artista ni ofrece su obra." },
      ],
    },
    en: {
      tag: "Sculptors to know",
      titulo: "Cristina Iglesias: Sculpture as Threshold",
      extracto: "San Sebastián, 1956. Architecture, water and bronze turned into thresholds you walk through, not around.",
      tiempo: "3 min read",
      fechaLabel: "October 9, 2026",
      body: [
        { type: "p", text: "Born in San Sebastián in 1956, Cristina Iglesias builds places rather than objects. You do not walk around her sculptures so much as enter them." },

        { type: "h2", text: "Between architecture and nature" },
        { type: "p", text: "Her work brings together bronze, steel, glass, alabaster and water. Walls are cast with the imprint of leaves and roots, and screens woven with text filter the light like a lattice. In her hands the line between a building and a landscape stops being clear." },

        { type: "h2", text: "Water as material" },
        { type: "p", text: "Water runs through much of what she makes. Deep Fountain (2006), in front of the Royal Museum of Fine Arts in Antwerp, fills and empties over a bed of cast bronze. Tres Aguas (2014) follows the course of water through three sites in Toledo. Hondalea (2021) carves a bronze seabed inside the lighthouse of Santa Clara Island, in the bay of her home city." },

        { type: "h2", text: "A door for the Prado" },
        { type: "p", text: "In 2007 she made the bronze doors for the extension of the Museo del Prado in Madrid. They read as a wall of cast vegetation, and they turn an entrance into a work you pass through." },

        { type: "h2", text: "Why she matters to collectors" },
        { type: "p", text: "Iglesias shows that sculpture can be an experience of space as much as an object, something you remember with the whole body. She received Spain's National Award for Plastic Arts in 1999." },

        { type: "p", text: "Ignia Learn is editorial. Ignia does not represent this artist or offer their work." },
      ],
    },
  },
];

export const getAprendeArticleBySlug = (slug: string) =>
  APRENDE_ARTICLES.find((a) => a.slug === slug);
