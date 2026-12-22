<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Prácticas regenerativas en los servicios turísticos',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> verificar la apropiación de los conocimientos relacionados con las características y procesos operativos de los servicios turísticos, los fundamentos y dimensiones de las prácticas regenerativas, la aplicación de lineamientos normativos y técnicos, la gestión regenerativa, la participación de actores territoriales y los mecanismos de seguimiento, evaluación y mejora de las acciones implementadas.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál de las siguientes características permite comprender la relación entre los servicios turísticos y el territorio?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La organización de servicios a partir de criterios exclusivamente comerciales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La prestación de actividades independientes de las condiciones territoriales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La interacción entre procesos turísticos, recursos, comunidades y condiciones locales.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La concentración de decisiones operativas en los establecimientos turísticos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia comprensión de los servicios turísticos como actividades vinculadas con las características ambientales, socioculturales y económicas del territorio, cuyas relaciones deben considerarse en la estructuración de prácticas regenerativas.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 2,
          texto:
            '¿Qué caracteriza la simultaneidad en la prestación de los servicios turísticos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La prestación y el consumo del servicio ocurren al mismo tiempo, mediante la interacción entre el personal y los visitantes.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Los bienes se producen de manera anticipada y se destinan exclusivamente al almacenamiento comercial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Los servicios se prestan independientemente de las expectativas y necesidades de los visitantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Los procedimientos utilizados son idénticos en todos los territorios y modalidades turísticas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la apropiación de las características de los servicios turísticos, especialmente la interacción entre prestadores y visitantes, que influye en la calidad de la experiencia y en la organización de los procesos operativos.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 3,
          texto:
            '¿Cuál es la secuencia correspondiente a los procesos operativos básicos de un servicio turístico?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Promoción, comercialización, ampliación, contratación y distribución.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Diagnóstico, certificación, publicidad, posicionamiento y expansión.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Contratación, facturación, promoción, distribución y comercialización.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Planificación, preparación, prestación, cierre, evaluación y mejora.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se demuestra identificación de las etapas operativas que permiten organizar la prestación de servicios turísticos, desde la definición inicial de actividades hasta la revisión de resultados y la incorporación de mejoras.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 4,
          texto:
            '¿Qué elemento caracteriza una práctica regenerativa aplicada a los servicios turísticos?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La aplicación de medidas ambientales sin considerar las relaciones territoriales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La contribución al fortalecimiento de capacidades ambientales, socioculturales y económicas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La incorporación de actividades promocionales orientadas a incrementar el número de visitantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La ejecución de acciones aisladas sin seguimiento ni participación de los actores territoriales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia comprensión del enfoque regenerativo como una orientación de gestión que busca fortalecer las capacidades y relaciones del territorio mediante acciones contextualizadas, articuladas y susceptibles de seguimiento.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 5,
          texto:
            '¿Cuál de las siguientes acciones corresponde principalmente a la dimensión sociocultural de las prácticas regenerativas?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La instalación de dispositivos para reducir el consumo de agua.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La sustitución de equipos para mejorar la eficiencia energética.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La participación de portadores de saberes locales en experiencias turísticas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La actualización de registros para controlar los costos operativos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la apropiación de la dimensión sociocultural de la regeneración turística, relacionada con la valoración de los saberes locales, la continuidad de las prácticas culturales y la participación de las comunidades.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 6,
          texto:
            '¿Qué criterio permite establecer la pertinencia de una práctica regenerativa en un servicio turístico?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Su correspondencia con las necesidades, capacidades y potencialidades del territorio.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Su semejanza con las actividades implementadas en otros destinos turísticos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Su potencial para incrementar la promoción comercial del establecimiento.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Su facilidad de ejecución sin considerar a los actores involucrados.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se demuestra comprensión de la pertinencia territorial como criterio para seleccionar prácticas regenerativas que respondan a necesidades identificadas y puedan desarrollarse de acuerdo con las condiciones y capacidades del servicio turístico.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 7,
          texto:
            '¿Cuál es la función principal de los lineamientos técnicos de sostenibilidad aplicables a los servicios turísticos?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Sustituir los procesos de planificación y evaluación de las empresas turísticas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Determinar las preferencias comerciales de los visitantes en cada destino.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Establecer una misma modalidad de prestación para todos los servicios.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Establecer requisitos y orientar procedimientos para la gestión de la sostenibilidad turística.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia identificación de la función de los lineamientos técnicos como referentes para organizar procesos, verificar requisitos y orientar la gestión de la sostenibilidad según las características de los servicios turísticos.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 8,
          texto:
            '¿Qué aspecto debe considerarse al aplicar disposiciones normativas y lineamientos técnicos a un servicio turístico?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La adopción de procedimientos uniformes para todas las modalidades turísticas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La identificación de requisitos aplicables según el tipo de servicio y sus actividades.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La utilización exclusiva de criterios comerciales para organizar las operaciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La sustitución de obligaciones legales por compromisos voluntarios de sostenibilidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la comprensión de la aplicación normativa diferenciada, considerando que los requisitos de calidad, seguridad y sostenibilidad deben identificarse según la naturaleza y las condiciones de operación de cada servicio turístico.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 9,
          texto:
            '¿Cuál de las siguientes acciones corresponde a la gestión ambiental de un establecimiento de alojamiento turístico?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La ampliación de la capacidad instalada sin evaluar el consumo de recursos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La organización de campañas comerciales para aumentar la ocupación hotelera.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El seguimiento del consumo de agua y energía, así como la generación de residuos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La modificación de tarifas sin revisar las condiciones ambientales del servicio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se demuestra identificación de medidas de gestión ambiental relacionadas con el uso de recursos y la generación de residuos, que proporcionan información para prevenir impactos y establecer oportunidades de mejora.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 10,
          texto:
            '¿Qué relación existe entre la calidad del servicio y la gestión regenerativa?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La calidad depende exclusivamente de la presentación comercial del servicio.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La gestión regenerativa reemplaza los procedimientos de atención al visitante.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La calidad se limita al cumplimiento de las expectativas económicas del prestador.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La calidad integra procesos de atención y mejora coherentes con el contexto territorial.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia comprensión de la relación entre calidad y gestión regenerativa, reconociendo que la prestación adecuada del servicio puede articularse con el respeto por las condiciones territoriales y la mejora de los procesos operativos.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 11,
          texto:
            '¿Cuál es el propósito de establecer objetivos en la gestión regenerativa de los servicios turísticos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Orientar las acciones hacia resultados definidos y relacionados con necesidades territoriales.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Determinar exclusivamente las metas comerciales de crecimiento del establecimiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Sustituir los mecanismos de participación durante la implementación de actividades.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Establecer compromisos generales sin indicadores ni posibilidades de seguimiento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la apropiación de la función de los objetivos como referentes para orientar las prácticas regenerativas, definir resultados esperados y facilitar su posterior seguimiento y evaluación.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 12,
          texto:
            '¿Qué información debe incluirse al organizar una práctica regenerativa para su implementación?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Únicamente la descripción de los atractivos turísticos disponibles.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Las acciones previstas, los responsables, los recursos y los tiempos de ejecución.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Exclusivamente los medios publicitarios para comunicar la iniciativa.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Las preferencias comerciales sin identificar condiciones operativas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se demuestra identificación de los elementos básicos de la gestión regenerativa, cuya articulación permite organizar actividades, asignar responsabilidades y establecer condiciones para su implementación.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 13,
          texto:
            '¿Qué criterios deben considerarse para priorizar prácticas regenerativas cuando los recursos disponibles son limitados?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La preferencia individual del responsable comercial del establecimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La facilidad para promocionar acciones sin comprobar su contribución territorial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La selección de actividades similares a las realizadas por otros prestadores.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La valoración de necesidades territoriales, la contribución esperada, la viabilidad y los recursos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se evidencia comprensión de la priorización como un proceso de valoración que permite seleccionar prácticas regenerativas considerando su pertinencia, contribución esperada y posibilidades reales de implementación.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 14,
          texto:
            '¿Cuál de las siguientes situaciones representa una aplicación de la gestión participativa en turismo regenerativo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La definición de actividades exclusivamente por parte de operadores externos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La comunicación de decisiones una vez finalizada su implementación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La concertación de acciones entre prestadores, comunidades y actores institucionales.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La contratación de servicios locales sin establecer espacios de participación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la apropiación de la gestión participativa como un proceso de diálogo y concertación que incorpora a diferentes actores territoriales en la construcción de acuerdos y decisiones relacionadas con las prácticas regenerativas.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 15,
          texto:
            '¿Qué finalidad tiene el reconocimiento de saberes locales en la estructuración de prácticas regenerativas?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Incorporar conocimientos territoriales mediante el diálogo y la participación de sus portadores.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Transformar todas las manifestaciones culturales en productos comerciales estandarizados.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Sustituir los conocimientos comunitarios por procedimientos externos de operación turística.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Utilizar prácticas tradicionales sin establecer acuerdos con las comunidades involucradas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se demuestra comprensión de la importancia de los saberes locales para reconocer experiencias, conocimientos y prácticas territoriales que pueden contribuir a la estructuración de iniciativas regenerativas culturalmente pertinentes.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 16,
          texto:
            '¿Qué elemento debe considerarse en la construcción de acuerdos participativos para implementar prácticas regenerativas?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La asignación informal de compromisos sin mecanismos de seguimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La definición concertada de responsabilidades, actividades y compromisos verificables.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La concentración de decisiones en un único actor sin participación territorial.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La formulación de compromisos generales independientes de los recursos disponibles.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia identificación de los acuerdos participativos como instrumentos para establecer compromisos, distribuir responsabilidades y facilitar la coordinación y el seguimiento de las acciones concertadas.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 17,
          texto:
            '¿Cuál es la función de los indicadores en el seguimiento de las prácticas regenerativas?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Reemplazar las evidencias documentales de las actividades ejecutadas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Establecer resultados favorables sin realizar mediciones periódicas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Determinar exclusivamente el nivel de satisfacción de los visitantes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Medir avances y resultados relacionados con los objetivos establecidos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Se reconoce la comprensión de los indicadores como herramientas que permiten recopilar información cualitativa o cuantitativa, verificar avances y valorar los resultados de las prácticas regenerativas.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 18,
          texto:
            '¿Qué característica debe cumplir una meta asociada con una práctica regenerativa?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Expresar una intención general sin establecer condiciones de cumplimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Formular un resultado independiente de los indicadores definidos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Establecer un resultado verificable dentro de un periodo determinado.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Describir actividades sin considerar las condiciones iniciales del servicio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se demuestra identificación de las metas como resultados esperados que deben formularse de manera verificable y relacionarse con indicadores, plazos y condiciones de referencia para facilitar su evaluación.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 19,
          texto:
            '¿Cuál de los siguientes elementos corresponde a una evidencia de verificación de una práctica regenerativa?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El registro de actividades realizadas y sus resultados documentados.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'La intención de desarrollar actividades durante el siguiente periodo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La descripción general de los beneficios esperados sin información registrada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La percepción individual sobre el cumplimiento de los compromisos establecidos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se evidencia comprensión de las evidencias de verificación como registros y documentos que permiten respaldar la ejecución de actividades y contrastar los resultados obtenidos con los compromisos y metas establecidos.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
        {
          id: 20,
          texto:
            '¿Cuál es la secuencia correspondiente al ciclo de seguimiento y mejora de las prácticas regenerativas?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Promocionar, comercializar, ampliar los servicios y aumentar el número de visitantes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Planificar, implementar, verificar resultados y ajustar acciones.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Diagnosticar, contratar proveedores, establecer precios y promocionar.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Registrar actividades, distribuir servicios, facturar y cerrar operaciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Se reconoce la apropiación del ciclo de mejora continua aplicado a las prácticas regenerativas, mediante la planificación de acciones, su implementación, la verificación de resultados y la incorporación de ajustes orientados al fortalecimiento de la gestión.',
          mensaje_incorrecto:
            'Se recomienda revisar nuevamente los contenidos del componente formativo para fortalecer la comprensión de los conceptos abordados.',
        },
      ],
      mensaje_final_aprobado:
        'Ha superado la actividad y demuestra apropiación de los contenidos abordados en el componente formativo.',
      mensaje_final_reprobado:
        'Se recomienda revisar nuevamente los contenidos del componente formativo.',
    },
  }),
}
</script>
