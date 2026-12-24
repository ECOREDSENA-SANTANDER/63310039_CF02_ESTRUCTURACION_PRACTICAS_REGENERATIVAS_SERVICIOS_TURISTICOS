export default {
  global: {
    Name: 'Prácticas regenerativas en los servicios turísticos',
    Description:
      'Este componente formativo aborda la planificación de prácticas regenerativas en los servicios turísticos, considerando las condiciones del territorio y los lineamientos técnicos y normativos. Incluye la definición de objetivos, acciones, responsabilidades y recursos, así como la participación comunitaria, la articulación de actores y el establecimiento de indicadores y estrategias de seguimiento y mejora.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Servicios turísticos y su relación con el territorio',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Tipologías de servicios turísticos',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Características de los servicios turísticos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Componentes de los servicios turísticos',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Procesos operativos de los servicios turísticos',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo:
              'Recursos utilizados en la prestación de servicios turísticos',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Relación entre los servicios turísticos y el territorio',
            hash: 't_1_6',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo:
          'Fundamentos de las prácticas regenerativas en los servicios turísticos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo:
              'Tipologías de prácticas regenerativas en los servicios turísticos',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Pertinencia de las prácticas regenerativas',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo:
              'Dimensiones de las prácticas regenerativas en los servicios turísticos',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo:
          'Normativa y lineamientos técnicos aplicables a los servicios turísticos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Sostenibilidad turística y lineamientos técnicos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Gestión ambiental aplicada a los servicios turísticos',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Calidad en la prestación de servicios turísticos',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Seguridad en los servicios turísticos',
            hash: 't_3_4',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Gestión regenerativa en los servicios turísticos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Objetivos de la gestión regenerativa',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Acciones de gestión regenerativa',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Responsables de la gestión regenerativa',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Recursos para la gestión regenerativa',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Temporalidad de las prácticas regenerativas',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo: 'Criterios de priorización de prácticas regenerativas',
            hash: 't_4_6',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Gestión participativa para la regeneración turística',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo:
              'Actores territoriales vinculados con la regeneración turística',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Reconocimiento de saberes locales',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo:
              'Estrategias de participación para la regeneración turística',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo: 'Coordinación y articulación institucional',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo:
              'Integración de la gestión participativa en los servicios turísticos',
            hash: 't_5_5',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Seguimiento y mejora de las prácticas regenerativas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo:
              'Indicadores para el seguimiento de prácticas regenerativas',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Metas para las prácticas regenerativas',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Evidencias y medios de verificación',
            hash: 't_6_3',
          },
          {
            numero: '6.4',
            titulo: 'Instrumentos de registro y seguimiento',
            hash: 't_6_4',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Acciones de mejora',
      significado:
        'actividades orientadas a corregir dificultades, fortalecer procedimientos y optimizar los resultados de las prácticas regenerativas, a partir de la información obtenida durante el seguimiento y la evaluación.',
    },
    {
      termino: 'Actores territoriales',
      significado:
        'personas, comunidades, organizaciones, empresas e instituciones que mantienen relaciones con el territorio y pueden intervenir en la planificación, implementación y seguimiento de iniciativas vinculadas con los servicios turísticos.',
    },
    {
      termino: 'Articulación institucional',
      significado:
        'proceso de coordinación entre entidades y organizaciones que permite intercambiar información, reconocer competencias y desarrollar acciones de cooperación relacionadas con objetivos territoriales compartidos.',
    },
    {
      termino: 'Corresponsabilidad territorial',
      significado:
        'principio de responsabilidad compartida mediante el cual los actores del territorio asumen compromisos y participan de manera coordinada en el desarrollo de iniciativas orientadas al logro de objetivos comunes, de acuerdo con sus competencias, capacidades y acuerdos.',
    },
    {
      termino: 'Dimensiones regenerativas',
      significado:
        'ámbitos de análisis que permiten comprender las relaciones entre los sistemas naturales y humanos del territorio e identificar oportunidades para fortalecer sus capacidades.',
    },
    {
      termino: 'Evidencias de verificación',
      significado:
        'documentos, registros, mediciones y otros elementos de información confiables y verificables que permiten comprobar la ejecución de actividades, el cumplimiento de compromisos o los resultados alcanzados durante el seguimiento de las prácticas regenerativas, según el aspecto que se pretende evaluar.',
    },
    {
      termino: 'Gestión participativa',
      significado:
        'conjunto de procesos de diálogo, concertación, coordinación y toma de decisiones que permiten incorporar a diferentes actores en la identificación, planificación, implementación y evaluación de iniciativas territoriales.',
    },
    {
      termino: 'Gestión regenerativa',
      significado:
        'proceso integral de planificación, organización, implementación, seguimiento y mejora de acciones orientadas a la recuperación, renovación y fortalecimiento de las capacidades ambientales, socioculturales y económicas del territorio, mediante la participación y articulación de los actores involucrados en los servicios turísticos.',
    },
    {
      termino: 'Indicadores de seguimiento',
      significado:
        'medidas cuantitativas o cualitativas que permiten valorar la ejecución de actividades, los avances y los resultados de las prácticas regenerativas en relación con los objetivos y las metas establecidos, mediante unidades de medida o criterios de valoración previamente definidos.',
    },
    {
      termino: 'Línea base',
      significado:
        'registro de las condiciones iniciales de un indicador, utilizado como referencia para comparar resultados posteriores e identificar posibles cambios asociados con las acciones implementadas.',
    },
    {
      termino: 'Metas',
      significado:
        'niveles de logro medibles o verificables que se espera alcanzar en un periodo determinado, definidos en función de los objetivos, los indicadores, la línea base, los recursos disponibles y las condiciones del servicio turístico.',
    },
    {
      termino: 'Prácticas regenerativas',
      significado:
        'acciones planificadas y contextualizadas que, mediante la participación y cooperación de los actores territoriales, buscan contribuir a la recuperación, renovación y fortalecimiento de las capacidades de los sistemas naturales y humanos, favoreciendo mejoras verificables en las condiciones ambientales, socioculturales y económicas del territorio.',
    },
    {
      termino: 'Priorización de prácticas regenerativas',
      significado:
        'proceso de valoración, selección y establecimiento del orden de importancia o atención de las acciones, mediante criterios de pertinencia territorial, contribución esperada, viabilidad técnica y económica, participación de los actores, cumplimiento normativo y posibilidades de seguimiento.',
    },
    {
      termino: 'Saberes locales',
      significado:
        'conocimientos, habilidades, experiencias y prácticas desarrollados por personas y comunidades a partir de sus relaciones históricas, culturales, productivas y cotidianas con el territorio.',
    },
    {
      termino: 'Seguimiento de prácticas regenerativas',
      significado:
        'proceso sistemático de recopilación, organización y revisión de información que permite verificar la ejecución de acciones, reconocer avances, identificar dificultades y establecer oportunidades de mejora en los servicios turísticos.',
    },
  ],
  referencias: [
    {
      referencia:
        'Bellato, L., Frantzeskaki, N., & Nygaard, C. A. (2023). Regenerative tourism: A conceptual framework leveraging theory and practice. Tourism Geographies, 25(4), 1026–1046.',
      link: '',
    },
    {
      referencia:
        'Decreto 646 de 2021 [Presidencia de la República]. Por el cual se adopta la Política Pública de Turismo Sostenible - Unidos por la Naturaleza. 16 de junio de 2021.',
      link: '',
    },
    {
      referencia:
        'Decreto 1072 de 2015 [Presidencia de la República]. Por medio del cual se expide el Decreto Único Reglamentario del Sector Trabajo. 26 de mayo de 2015.',
      link: '',
    },
    {
      referencia:
        'Decreto 1076 de 2015 [Presidencia de la República]. Por medio del cual se expide el Decreto Único Reglamentario del Sector Ambiente y Desarrollo Sostenible. 26 de mayo de 2015.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano de Normas Técnicas y Certificación. (2020). Sistema de gestión de la sostenibilidad para los establecimientos gastronómicos, bares y similares. Requisitos (NTC 6496:2020).',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano de Normas Técnicas y Certificación. (2021). Sistema de gestión de la sostenibilidad para organizaciones que prestan el servicio de transporte turístico. Requisitos (NTC 6505:2021).',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano de Normas Técnicas y Certificación. (17 de marzo de 2025). Plan de migración y actualización de las normas para la certificación de los servicios de calidad turística, sostenibilidad turística y turismo de aventura.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano de Normas Técnicas y Certificación. (2026a). Destinos y áreas turísticos. Requisitos de sostenibilidad (NTC 6725:2026).',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano de Normas Técnicas y Certificación. (2026b). Sistema de gestión de la sostenibilidad para agencias de viajes. Requisitos (NTC 6502:2026).',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano de Normas Técnicas y Certificación. (2026c). Sistema de gestión de la sostenibilidad para establecimientos de alojamiento. Requisitos (NTC 6503:2026).',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano de Normas Técnicas y Certificación. (2026d). Sistema de gestión de sostenibilidad para eventos y OPC. Requisitos y orientación de uso (NTC 6487:2026).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2014a). Adventure tourism - Information for participants (ISO Standard No. 21103:2014).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2014b). Adventure tourism - Safety management systems - Requirements (ISO Standard No. 21101:2014).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2026a). Quality management - Fundamentals and vocabulary (ISO 9000:2026).',
      link: '',
    },
    {
      referencia:
        'International Organization for Standardization. (2026b). Quality management systems – Requirements (ISO 9001:2026).',
      link: '',
    },
    {
      referencia:
        'Ley 99 de 1993. Por la cual se crea el Ministerio del Medio Ambiente, se reordena el Sector Público encargado de la gestión y conservación del medio ambiente y los recursos naturales renovables, se organiza el Sistema Nacional Ambiental, SINA, y se dictan otras disposiciones. 22 de diciembre de 1993. Diario Oficial n.º 41.146.',
      link: '',
    },
    {
      referencia:
        'Ley 1101 de 2006. Por la cual se modifica la Ley 300 de 1996 - Ley General de Turismo y se dictan otras disposiciones. 23 de noviembre de 2006. Diario Oficial n.º 46.461.',
      link: '',
    },
    {
      referencia:
        'Ley 1558 de 2012. Por la cual se modifica la Ley 300 de 1996 - Ley General de Turismo, la Ley 1101 de 2006 y se dictan otras disposiciones. 10 de julio de 2012. Diario Oficial n.º 48.487.',
      link: '',
    },
    {
      referencia:
        'Ley 2068 de 2020. Por el cual se modifica la Ley General de Turismo y se dictan otras disposiciones. 31 de diciembre de 2020. Diario Oficial n.º 51.544.',
      link: '',
    },
    {
      referencia:
        'Mang, P., & Reed, B. (2012). Designing from place: A regenerative framework and methodology. Building Research & Information, 40(1), 23–38.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Comercio, Industria y Turismo. (2020). Política de turismo sostenible: Unidos por la Naturaleza.',
      link: '',
    },
    {
      referencia:
        'Resolución 0312 de 2019 [Ministerio del Trabajo]. Por la cual se definen los Estándares Mínimos del Sistema de Gestión de la Seguridad y Salud en el Trabajo SG-SST. 13 de febrero de 2019.',
      link: '',
    },
    {
      referencia:
        'Resolución 0612 de 2024 [Ministerio de Comercio, Industria y Turismo]. Por la cual se reglamenta el artículo 12 de la Ley 2068 de 2020 y se dictan otras disposiciones. 16 de mayo de 2024.',
      link: '',
    },
    {
      referencia:
        'Socatelli, M. A. (2020). Fundamentos del desarrollo regenerativo y el turismo regenerativo. Fundación REImagine.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Edison Eduardo Mantilla Cuadros',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Leidy Nataly Ramírez Díaz',
          cargo: 'Experta temática',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Sandra Paola Morales Páez',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Julián Fernando Vanegas Vega',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Pedro Alonso Bolivar González',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'johann teran carvajal',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: ' ',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: ' ',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
