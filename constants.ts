import { CatalogCategory, Service } from './types';

export const COMPANY_INFO = {
  name: "Welltec Aplicaciones C.A.",
  location: "Av. Intercomunal, Sector Las Morochas, Ciudad Ojeda, Zulia, Venezuela",
  phone: "+58 414 123 4567", // Placeholder based on request
  email: "contacto@welltecaplicaciones.com",
  hours: "Lunes a Viernes / Atención 24h para Operaciones",
};

export const SERVICES: Service[] = [
  {
    title: "Alquiler de Herramientas",
    description: "Disponibilidad inmediata de una amplia flota de equipos para Coiled Tubing y Snubbing.",
    iconName: "Wrench"
  },
  {
    title: "Fabricación y Diseño",
    description: "Capacidad de manufactura de herramientas a medida, molinos y zapatas según las especificaciones de su pozo.",
    iconName: "DraftingCompass"
  },
  {
    title: "Mantenimiento",
    description: "Servicio de reparación, redressing y pruebas de funcionamiento en taller propio.",
    iconName: "Settings"
  },
  {
    title: "Asesoría Técnica",
    description: "Acompañamiento de personal experto para la selección y operación de las herramientas en campo.",
    iconName: "Users"
  }
];

export const CATALOG_DATA: CatalogCategory[] = [
  {
    id: "motores",
    title: "A. Motores y Cabezales de Fondo",
    description: "Potencia y control para operaciones exigentes.",
    items: [
      {
        title: "Ensamble de Motor (Motor Head Assembly)",
        description: "Diseño compacto que combina tres componentes esenciales para la sarta: válvulas de retención de doble charnela, desconexión activada por bola y subconjunto de circulación doble.",
        features: [
          "Control Total: Válvulas anti-retorno.",
          "Seguridad: Desconexión por presión y perfil GS.",
          "Circulación: Altas tasas de flujo al anular."
        ],
        imageUrl: "https://picsum.photos/400/300?random=1"
      },
      {
        title: "Motor de Fondo (PDM)",
        description: "Tecnología líder en secciones de potencia y cojinetes para entornos exigentes. Diseño modular adaptable a altas temperaturas y fluidos agresivos.",
        features: [
          "Aplicaciones: Fresado, extracción de tapones, perforación.",
          "Rendimiento: Fiabilidad en Coiled Tubing y tubería unida."
        ],
        imageUrl: "https://picsum.photos/400/300?random=2"
      }
    ]
  },
  {
    id: "molienda",
    title: "B. Herramientas de Molienda y Corte",
    description: "Soluciones precisas para intervención de pozos.",
    items: [
      {
        title: "Miladores (Mills)",
        description: "Amplia flota de alquiler y fabricación a medida (cónicos, convexos, de fondo plano).",
        features: [
          "Personalización: Diseños para cuellos de pesca específicos.",
          "Estructura de Corte: Carburo triturado o insertos probados."
        ],
        imageUrl: "https://picsum.photos/400/300?random=3"
      },
      {
        title: "Zapatas Miladoras (Washover Shoes)",
        description: "Diseños planos, festoneados y almenados. Ideales para operaciones de lavado y recuperación sobre tubería.",
        imageUrl: "https://picsum.photos/400/300?random=4"
      },
      {
        title: "Cortadores Internos de Tubería",
        description: "Alternativa segura y ecológica a los cortes químicos o explosivos.",
        features: [
          "Activación hidráulica por presión de flujo.",
          "Cuchillas revestidas para diversos grados de tubería."
        ],
        imageUrl: "https://picsum.photos/400/300?random=5"
      }
    ]
  },
  {
    id: "pesca",
    title: "C. Herramientas de Pesca",
    description: "Recuperación efectiva con tecnología avanzada.",
    items: [
      {
        title: "Pescantes Hidráulicos 'Flow Release'",
        description: "Permite enganchar y liberar la herramienta múltiples veces en el pozo mediante circulación.",
        features: [
          "JDC (Externo): Limpieza a chorro.",
          "Slick Catch: Para cuerpos lisos.",
          "GS: Para cuellos internos tipo GS."
        ],
        imageUrl: "https://picsum.photos/400/300?random=6"
      },
      {
        title: "Pescantes Mecánicos (Serie 150)",
        description: "La herramienta estándar de la industria. Diseñada para soportar tirones intensos, torsión y martilleo.",
        imageUrl: "https://picsum.photos/400/300?random=7"
      },
      {
        title: "Bloques de Impresión",
        description: "Herramienta de plomo esencial para identificar el objeto en el fondo y seleccionar la estrategia adecuada.",
        imageUrl: "https://picsum.photos/400/300?random=8"
      }
    ]
  },
  {
    id: "martillos",
    title: "D. Martillos y Fuerza",
    description: "Impacto controlado para liberar obstrucciones.",
    items: [
      {
        title: "Martillos Percutores (Bi-Directional Impact)",
        description: "Generan impactos de alta frecuencia controlados por caudal. Sin elastómeros, aptos para ambientes hostiles.",
        imageUrl: "https://picsum.photos/400/300?random=9"
      },
      {
        title: "Martillos para Pesca (Hydraulic CT Jar)",
        description: "Nuevo diseño de sacudidas bidireccionales. Permite variar la intensidad del impacto desde la superficie.",
        imageUrl: "https://picsum.photos/400/300?random=10"
      }
    ]
  },
  {
    id: "limpieza",
    title: "E. Limpieza y Accesorios",
    description: "Optimización y mantenimiento del pozo.",
    items: [
      {
        title: "Venturi Bailer (Cesta de Chorro)",
        description: "Sistema de aspiración por vacío para recuperar escombros mediante efecto Venturi.",
        imageUrl: "https://picsum.photos/400/300?random=11"
      },
      {
        title: "Limpieza (Jetting) Convencional y Rotatorio",
        description: "Cabezales giratorios controlados por freno viscoso para remover incrustaciones sin dañar el tubular.",
        imageUrl: "https://picsum.photos/400/300?random=12"
      },
      {
        title: "Accesorios Especiales",
        description: "Componentes críticos para la configuración de la sarta.",
        features: [
          "Junta Articulada: 15° desviación y rotación 360°.",
          "Deployment Bar: Sistema para sartas largas.",
          "Swivel: Eslabón giratorio bloqueable."
        ],
        imageUrl: "https://picsum.photos/400/300?random=13"
      }
    ]
  }
];