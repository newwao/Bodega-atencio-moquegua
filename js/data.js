/**
 * Configuración y datos principales para Bodega Atencio
 */
const BODEGA_DATA = {
  business: {
    name: "Bodega Atencio",
    logo: "🍷",
    phone: "+51 987 654 321",
    whatsapp: "51987654321",
    address: "Av. Balta 123, Moquegua, Perú",
    email: "contacto@bodegaatencio.com",
    hours: "Lunes a Sábado: 9:00 AM - 6:00 PM"
  },
  socials: {
    facebook: "https://www.facebook.com/atenciotapia",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    whatsapp: "https://wa.me/51987654321",
    youtube: "https://youtube.com"
  },
  heroSlider: [
    "assets/images/portada de bodega atencio.jpg",
    "assets/images/foto portada 2.jpg",
    "assets/images/foto portada 3.jpg",
    "assets/images/foto portada 4.jpg",
    "assets/images/bodega atencio local.jpg"
  ],
  products: [
    {
      id: 1,
      name: "Vino Borgoña",
      category: "Vinos",
      description: "Vino dulce y afrutado de uva Borgoña.",
      price: 25.0,
      image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=500&auto=format&fit=crop&q=60",
      offer: false,
      tastingNotes: "Aromas intensos a frutos rojos, fresa y ciruela. En boca es dulce, suave y de final agradable.",
      pairing: "Ideal para acompañar postres, quesos suaves o disfrutar solo como aperitivo."
    },
    {
      id: 2,
      name: "Vino Tinto",
      category: "Vinos",
      description: "Vino tinto seco, ideal para carnes.",
      price: 30.0,
      image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=500&auto=format&fit=crop&q=60",
      offer: true,
      tastingNotes: "Notas a madera, especias y frutos negros. En boca tiene buen cuerpo y taninos equilibrados.",
      pairing: "Perfecto con carnes rojas a la parrilla, pastas con salsas fuertes y quesos maduros."
    },
    {
      id: 3,
      name: "Vino Blanco",
      category: "Vinos",
      description: "Vino blanco semi seco, perfecto para pescados.",
      price: 28.0,
      image: "assets/images/vino_blanco_1785434275474.jpg",
      offer: false,
      tastingNotes: "Aromas cítricos y florales. En boca es fresco, ligero y con una acidez equilibrada.",
      pairing: "Excelente con pescados, mariscos, ensaladas frescas y carnes blancas."
    },
    {
      id: 4,
      name: "Vino Rosé",
      category: "Vinos",
      description: "Vino rosado suave y refrescante.",
      price: 28.0,
      image: "assets/images/vino_rose_1785434290071.jpg",
      offer: false,
      tastingNotes: "Aromas a frambuesa y flores blancas. En boca es refrescante, ligero y afrutado.",
      pairing: "Acompaña muy bien paellas, comida asiática, sushi y postres ligeros."
    },
    {
      id: 5,
      name: "Pisco Quebranta",
      category: "Piscos",
      description: "Pisco puro de uva Quebranta.",
      price: 45.0,
      image: "assets/images/botella_pisco_1785434301851.jpg",
      offer: true,
      tastingNotes: "Aromas limpios, notas a plátano, manzana y un toque herbáceo. En boca es fuerte y estructurado.",
      pairing: "Ideal para la preparación del clásico Pisco Sour o disfrutarlo puro."
    },
    {
      id: 6,
      name: "Pisco Acholado",
      category: "Piscos",
      description: "Blend de uvas pisqueras seleccionadas.",
      price: 50.0,
      image: "assets/images/botella_pisco_1785434301851.jpg",
      offer: false,
      tastingNotes: "Complejo en nariz, con notas florales, cítricas y afrutadas. En boca es redondo y persistente.",
      pairing: "Perfecto para Chilcanos, coctelería variada o degustación pura."
    },
    {
      id: 7,
      name: "Pisco Italia",
      category: "Piscos",
      description: "Pisco aromático de uva Italia.",
      price: 55.0,
      image: "https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=500&auto=format&fit=crop&q=60",
      offer: false,
      tastingNotes: "Gran intensidad aromática, destacan notas a uva fresca, jazmín y frutas tropicales. En boca es sedoso.",
      pairing: "Excelente puro o en coctelería fina donde resalten sus aromas."
    },
    {
      id: 8,
      name: "Macerado de Damasco",
      category: "Macerados",
      description: "Exquisito macerado con damascos de Moquegua.",
      price: 35.0,
      image: "assets/images/macerado_licor_1785434315965.jpg",
      offer: false,
      tastingNotes: "Aromas dulces e intensos a damasco maduro. En boca es dulce, cálido y frutal.",
      pairing: "Ideal como digestivo, con postres o mezclado en coctelería de autor."
    },
    {
      id: 9,
      name: "Macerado de Café",
      category: "Macerados",
      description: "Intenso sabor a café peruano en pisco.",
      price: 35.0,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&auto=format&fit=crop&q=60",
      offer: false,
      tastingNotes: "Aromas marcados a granos de café tostado, caramelo y chocolate. En boca es intenso y dulce.",
      pairing: "Perfecto para acompañar tiramisú, postres con chocolate o beberlo frío."
    },
    {
      id: 10,
      name: "Licor de Higo",
      category: "Licores",
      description: "Dulce licor artesanal de higo.",
      price: 30.0,
      image: "assets/images/macerado_licor_1785434315965.jpg",
      offer: false,
      tastingNotes: "Aromas dulces y profundos a higos confitados. En boca es espeso, meloso y reconfortante.",
      pairing: "Acompaña muy bien quesos azules, postres a base de nueces o como bajativo."
    }
  ],
  promotions: [
    {
      id: 1,
      title: "2 vinos por S/50",
      description: "Lleva 2 vinos Borgoña o Rosé por un precio especial.",
      image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: 2,
      title: "10% de dscto en Piscos",
      description: "Aprovecha nuestro descuento en toda la línea de piscos.",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500&auto=format&fit=crop&q=60"
    },
    {
      id: 3,
      title: "Promoción Fiestas Patrias",
      description: "Pisco Acholado + Vino Tinto a solo S/75.",
      image: "assets/images/botella_pisco_1785434301851.jpg"
    }
  ],
  pos: [
    {
      id: 1,
      name: "Bodega Principal",
      address: "Av. Balta 123, Moquegua",
      hours: "Lun-Sáb: 9am - 6pm",
      phone: "+51 987 654 321",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3809.845422896677!2d-70.9388383!3d-17.1952865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9144d5d9c2e0bb1b%3A0x6b4507b9a5c898c6!2sPlaza%20de%20Armas%20de%20Moquegua!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe"
    },
    {
      id: 2,
      name: "Sucursal Centro",
      address: "Calle Moquegua 456, Moquegua",
      hours: "Lun-Dom: 10am - 8pm",
      phone: "+51 987 654 322",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3809.845422896677!2d-70.9388383!3d-17.1952865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9144d5d9c2e0bb1b%3A0x6b4507b9a5c898c6!2sPlaza%20de%20Armas%20de%20Moquegua!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe"
    }
  ],
  testimonials: [
    { id: 1, name: "Carlos M.", text: "Los mejores vinos de Moquegua. Siempre los compro para reuniones familiares.", rating: 5 },
    { id: 2, name: "Lucía F.", text: "El macerado de damasco es espectacular. Excelente atención y calidad.", rating: 5 },
    { id: 3, name: "Roberto G.", text: "Tradición pura. Sus piscos son de primera y los precios muy justos.", rating: 5 }
  ],
  gallery: [
    "assets/images/PANO_20260415_110051.jpg",
    "assets/images/bodega atencio local 2.jpg",
    "assets/images/IMG_20260415_110035.jpg",
    "assets/images/IMG_20260415_110230.jpg",
    "assets/images/IMG_20260320_113635.jpg",
    "assets/images/IMG_20260320_114502.jpg"
  ]
};
