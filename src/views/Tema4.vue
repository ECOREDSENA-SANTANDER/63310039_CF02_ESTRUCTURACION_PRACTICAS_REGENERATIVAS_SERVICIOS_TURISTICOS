<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Gestión regenerativa en los servicios turísticos
    
    .row.g-0.align-items-stretch.mb-5
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema4/1.png')
      .col(data-aos="fade-left")
        .bg7.h-100.p-4.cen
          img.img-t.mb-4.mx-lg-2(src='@/assets/curso/tema4/2.svg')
          p.mb-0.mx-lg-2 La gestión regenerativa en los servicios turísticos comprende la planificación, organización e implementación de acciones orientadas a fortalecer las capacidades ambientales, socioculturales y económicas del territorio. Su aplicación parte del reconocimiento de las necesidades, los recursos y las potencialidades locales, con el propósito de incorporar prácticas que contribuyan al bienestar de las comunidades y al fortalecimiento de los sistemas naturales y sociales.

    .row.justify-content-center.align-items-center.mb-0
      .col-lg-7
        p.mb-lg-3.mb-4 A diferencia de las acciones centradas únicamente en reducir impactos negativos, el enfoque regenerativo busca generar contribuciones positivas al territorio mediante la cooperación entre los prestadores turísticos, las comunidades y otros actores involucrados. Esto requiere comprender las relaciones entre las actividades turísticas y las dinámicas locales, así como establecer compromisos acordes con las características del entorno.
        p.mb-0 Para desarrollar esta gestión, es necesario definir objetivos, organizar acciones, asignar responsabilidades, identificar recursos, establecer tiempos de ejecución y determinar criterios de priorización. Estos elementos permiten estructurar prácticas viables, pertinentes y articuladas con las condiciones del servicio turístico.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema4/3.png')


    separador
    #t_4_1.titulo-segundo.mb-5
      h2 4.1 Objetivos de la gestión regenerativa

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        img(src='@/assets/curso/tema4/4.png')
    
    p.mb-4 Los objetivos de la gestión regenerativa establecen los resultados que se pretenden alcanzar mediante la incorporación de prácticas regenerativas en los servicios turísticos. Su formulación orienta la toma de decisiones, facilita la organización de los recursos y permite definir criterios para evaluar los avances obtenidos.

    p.mb-5 Estos objetivos deben responder a necesidades identificadas en el territorio y guardar relación con las capacidades del prestador turístico. Asimismo, deben expresar con claridad los cambios esperados y facilitar la identificación de resultados verificables.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .cajon.color-acento-contenido.p-lg-5.p-4.mb-0
          p.mb-0 Por ejemplo, un establecimiento de alojamiento puede formular un objetivo orientado a fortalecer las relaciones comerciales con productores locales, mediante acuerdos de abastecimiento que favorezcan la economía territorial. Por su parte, un operador de turismo de naturaleza puede establecer un objetivo relacionado con su participación en iniciativas de recuperación ecológica, desarrolladas en coordinación con organizaciones y actores competentes.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Características de los objetivos regenerativos

    p.mb-4 Para formular objetivos pertinentes, es necesario considerar criterios que permitan relacionar las necesidades identificadas con los resultados esperados y las posibilidades reales de implementación.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 6.
          | Características para formular objetivos de gestión regenerativa
        .tabla-a.tab6.mb-0
          table
            thead
              tr
                th Característica
                th Descripción
            tbody
              tr
                td Claridad
                td Expresar de manera precisa el resultado que se pretende alcanzar.
              tr
                td Pertinencia
                td Responder a necesidades y potencialidades identificadas en el territorio.
              tr
                td Coherencia
                td Mantener relación con las características y procesos del servicio turístico.
              tr
                td Viabilidad
                td Considerar las capacidades técnicas, económicas y operativas disponibles.
              tr
                td Temporalidad
                td Establecer un periodo para desarrollar las acciones propuestas.
              tr
                td Verificabilidad
                td Permitir la identificación de evidencias para valorar los resultados.
              tr
                td Participación
                td Incorporar acuerdos y responsabilidades de los actores involucrados.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Formulación de objetivos según las dimensiones regenerativas

    p.mb-4 Los objetivos pueden organizarse a partir de las dimensiones ambiental, sociocultural y económica, según las necesidades y oportunidades identificadas durante el diagnóstico. Esta clasificación facilita la definición de resultados relacionados con el fortalecimiento de las condiciones del territorio.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 7.
          | Ejemplos de objetivos regenerativos en servicios turísticos
        .tabla-a.tab7.mb-0
          table
            thead
              tr
                th Dimensión
                th Situación identificada
                th Objetivo propuesto
            tbody
              tr
                td Ambiental
                td Generación de residuos orgánicos sin aprovechamiento.
                td Fortalecer el aprovechamiento de residuos orgánicos mediante iniciativas articuladas con actores del territorio.
              tr
                td Ambiental
                td Deterioro de áreas naturales relacionadas con la actividad turística.
                td Contribuir a procesos de recuperación ecológica mediante la participación en iniciativas técnicamente orientadas.
              tr
                td Sociocultural
                td Escasa participación de personas portadoras de saberes locales en experiencias turísticas.
                td Promover su participación concertada en actividades que fortalezcan el reconocimiento y la transmisión de conocimientos territoriales.
              tr
                td Sociocultural
                td Limitada articulación entre prestadores turísticos y organizaciones comunitarias.
                td Fortalecer espacios de diálogo y cooperación para desarrollar iniciativas de beneficio compartido.
              tr
                td Económica
                td Baja vinculación de proveedores locales.
                td Ampliar las relaciones comerciales responsables con productores y emprendimientos del territorio.
              tr
                td Económica
                td Necesidad de fortalecer capacidades productivas locales.
                td Promover acuerdos de cooperación que contribuyan al desarrollo de capacidades de los proveedores del territorio.

    p.mb-0 Los ejemplos muestran que un objetivo regenerativo debe relacionar una necesidad concreta con una contribución esperada. Su alcance dependerá de las condiciones del servicio, la participación de los actores y las posibilidades de seguimiento.


    separador
    #t_4_2.titulo-segundo.mb-5
      h2 4.2 Acciones de gestión regenerativa

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-8
        p.mb-4 Las acciones de gestión regenerativa son las actividades que permiten avanzar hacia el cumplimiento de los objetivos establecidos. Su definición debe considerar las características del servicio turístico, las necesidades del territorio, los recursos disponibles y la participación de los actores involucrados.
        .bg1.p-4.mb-4
          p.mb-0.mt-lg-4.mb-lg-4.mx-lg-3 Estas acciones pueden incorporarse en procesos de abastecimiento, operación, mantenimiento, atención al visitante, interpretación del patrimonio, aprovechamiento de recursos y articulación comunitaria. Su implementación requiere mantener coherencia con los objetivos formulados, cumplir las disposiciones normativas aplicables y considerar los posibles efectos sobre el entorno.
        p.mb-0 Desde el enfoque regenerativo, las actividades no deben desarrollarse como intervenciones aisladas, sino como parte de iniciativas que fortalezcan las relaciones entre los prestadores turísticos, las comunidades y los sistemas naturales.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema4/5.png')

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Identificación de acciones regenerativas
    
    p.mb-5 Para identificar las acciones, es necesario analizar los resultados del diagnóstico y reconocer las oportunidades de intervención. A partir de esta información, pueden definirse alternativas relacionadas con las dimensiones ambiental, sociocultural y económica.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .cajon.color-acento-contenido.p-lg-5.p-4.mb-0
          p.mb-0 Por ejemplo, un establecimiento gastronómico interesado en fortalecer su relación con productores locales puede identificar proveedores, establecer acuerdos de abastecimiento responsable y definir mecanismos de seguimiento. De manera similar, un operador de turismo de naturaleza puede participar en actividades de interpretación ambiental y recuperación ecológica, en coordinación con organizaciones del territorio.  Las acciones seleccionadas deben responder a los objetivos propuestos y contar con condiciones que permitan su desarrollo.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 8.
          | Clasificación de acciones de gestión regenerativa
        .tabla-a.tab8.mb-0
          table
            thead
              tr
                th Tipo de acción
                th Propósito
                th Ejemplo
            tbody
              tr
                td Diagnóstico
                td Reconocer necesidades, capacidades y oportunidades.
                td Caracterizar proveedores y relaciones territoriales.
              tr
                td Organización
                td Establecer procedimientos y responsabilidades.
                td Definir acuerdos para la participación de actores.
              tr
                td Implementación
                td Desarrollar las actividades propuestas.
                td Incorporar prácticas de aprovechamiento responsable de materiales.
              tr
                td Articulación
                td Fortalecer relaciones de cooperación.
                td Establecer alianzas con organizaciones comunitarias.
              tr
                td Formación
                td Desarrollar conocimientos y capacidades.
                td Realizar procesos formativos sobre prácticas regenerativas.
              tr
                td Seguimiento
                td Registrar información y valorar avances.
                td Aplicar instrumentos de registro e indicadores.
              tr
                td Mejora
                td Ajustar las acciones a partir de los resultados obtenidos.
                td Modificar procedimientos para fortalecer su pertinencia y efectividad.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Secuencia para estructurar acciones regenerativas
    
    p.mb-4 La organización de las acciones requiere establecer una secuencia que relacione las necesidades identificadas con los objetivos, las actividades y los resultados esperados. Este proceso facilita la planificación y permite reconocer los elementos necesarios para su ejecución.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Figura 2.
          | Secuencia de acciones regenerativas
        .bg4.p-lg-5.p-4
          img.img-a.img-t(src='@/assets/curso/tema4/6.svg', alt='Diagrama de flujo horizontal con seis etapas conectadas por flechas: identificación de necesidades, definición de objetivos, selección de acciones, organización de recursos, implementación y verificación de resultados para la mejora.')

    p.mb-0 Esta secuencia puede adaptarse a las características del servicio turístico y a los acuerdos establecidos con los actores participantes.


    separador
    #t_4_3.titulo-segundo.mb-5
      h2 4.3 Responsables de la gestión regenerativa

    p.mb-4 La asignación de responsabilidades permite identificar a los actores que intervienen en la planificación, implementación y seguimiento de las prácticas regenerativas. Su definición facilita la coordinación de actividades y establece compromisos relacionados con los objetivos propuestos.

    p.mb-5 En los servicios turísticos pueden participar directivos, personal operativo, proveedores, organizaciones comunitarias, instituciones y visitantes. Sin embargo, las funciones deben establecerse de acuerdo con las competencias, capacidades y posibilidades de participación de cada actor.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        img(src='@/assets/curso/tema4/7.png')

    p.mb-4 Cuando las iniciativas involucren personas u organizaciones externas, es necesario concertar las actividades y precisar los compromisos asumidos, respetando su autonomía y formas de organización.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 9.
          | Actores y responsabilidades en la gestión regenerativa
        .tabla-a.tab9.mb-0
          table
            thead
              tr
                th Actor
                th Responsabilidad potencial
            tbody
              tr
                td Dirección o administración del servicio
                td Orientar decisiones, asignar recursos y verificar el cumplimiento de los objetivos.
              tr
                td Personal operativo
                td Incorporar las acciones definidas en los procesos de prestación del servicio.
              tr
                td Responsable de sostenibilidad o gestión ambiental
                td Coordinar las actividades ambientales y apoyar el seguimiento de resultados.
              tr
                td Proveedores locales
                td Participar en acuerdos de abastecimiento responsable y cooperación.
              tr
                td Organizaciones comunitarias
                td Aportar conocimientos y participar en actividades concertadas.
              tr
                td Instituciones y autoridades competentes
                td Orientar o intervenir según sus funciones y competencias.
              tr
                td Visitantes
                td Participar voluntariamente en las iniciativas y cumplir las orientaciones del servicio.

    p.mb-0 La distribución de responsabilidades debe favorecer la cooperación y asegurar que cada participante conozca las actividades a su cargo. Esto contribuye a una implementación organizada y facilita el seguimiento de los compromisos establecidos.


    separador
    #t_4_4.titulo-segundo.mb-5
      h2 4.4 Recursos para la gestión regenerativa

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-8
        p.mb-4 Los recursos son los medios necesarios para desarrollar las acciones propuestas y alcanzar los objetivos establecidos. Su identificación permite determinar la viabilidad de las iniciativas y organizar los elementos requeridos para su implementación.
        .bg1.p-4.mb-4
          p.mb-0.mt-lg-4.mb-lg-4.mx-lg-3 En los servicios turísticos, estos recursos pueden ser humanos, materiales, financieros, tecnológicos, naturales, culturales y organizacionales. Su disponibilidad y utilización deben evaluarse según las características de cada actividad y las condiciones del territorio.
        p.mb-0 Desde el enfoque regenerativo, la gestión de recursos también implica considerar su procedencia, las condiciones de aprovechamiento y su posible contribución al fortalecimiento de las capacidades locales.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema4/8.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 10.
          | Recursos necesarios para desarrollar prácticas regenerativas
        .tabla-a.tab10.mb-0
          table
            thead
              tr
                th Tipo de recurso
                th Descripción
                th Ejemplo
            tbody
              tr
                td Humanos
                td Personas, conocimientos, habilidades y capacidades necesarias para desarrollar las actividades.
                td Personal operativo, profesionales y participantes comunitarios.
              tr
                td Materiales
                td Insumos, herramientas y equipos utilizados durante la implementación.
                td Recipientes, materiales de registro y herramientas de trabajo.
              tr
                td Financieros
                td Recursos económicos destinados al desarrollo de las acciones.
                td Presupuesto para actividades, insumos y servicios especializados.
              tr
                td Tecnológicos
                td Herramientas digitales y sistemas que apoyan la gestión.
                td Aplicaciones de registro y seguimiento.
              tr
                td Naturales
                td Elementos del entorno relacionados con las iniciativas.
                td Suelo, agua y vegetación, según las condiciones de uso y protección.
              tr
                td Culturales
                td Conocimientos, expresiones y prácticas propias del territorio.
                td Saberes tradicionales e información patrimonial.
              tr
                td Organizacionales
                td Acuerdos, procedimientos y mecanismos de coordinación.
                td Alianzas, convenios y protocolos internos.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Uso responsable de los recursos

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        img(src='@/assets/curso/tema4/9.png')

    p.mb-5 La utilización de los recursos debe responder a las necesidades de cada iniciativa y considerar sus posibles efectos sobre el territorio. Por ejemplo, la selección de materiales requiere evaluar su funcionalidad, procedencia y posibilidades de aprovechamiento, mientras que la participación del talento humano debe reconocer las competencias necesarias y las condiciones adecuadas para desarrollar las actividades.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .cajon.color-acento-contenido.p-lg-5.p-4.mb-0
          p.mb-0 En el caso de los conocimientos y expresiones culturales, su incorporación exige establecer acuerdos con las personas y comunidades involucradas, respetando sus decisiones y formas de representación.

    p.mb-0 De esta manera, la gestión de recursos contribuye tanto a la viabilidad de las prácticas como al establecimiento de relaciones responsables con el entorno y sus habitantes.


    separador
    #t_4_5.titulo-segundo.mb-5
      h2 4.5 Temporalidad de las prácticas regenerativas

    p.mb-4 La temporalidad comprende la organización de los periodos necesarios para planificar, implementar y evaluar las acciones regenerativas. Su definición permite establecer una secuencia de actividades y reconocer las condiciones que pueden influir en su desarrollo.

    p.mb-5 En los servicios turísticos, la programación debe considerar los ciclos operativos, la estacionalidad de la demanda, las condiciones ambientales, la disponibilidad de recursos y los compromisos establecidos con los actores participantes.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        img(src='@/assets/curso/tema4/10.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .cajon.color-acento-contenido.p-lg-5.p-4.mb-0
          p.mb-0 Por ejemplo, una iniciativa de recuperación de vegetación debe considerar las condiciones climáticas y los periodos técnicamente apropiados para su implementación. De igual manera, una experiencia de interpretación cultural puede requerir espacios previos de diálogo y concertación con las comunidades involucradas.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 11.
          | Temporalidad de las prácticas regenerativas
        .tabla-a.tab11.mb-0
          table
            thead
              tr
                th Periodo
                th Características
                th Ejemplo de acción
            tbody
              tr
                td Corto plazo
                td Actividades que pueden desarrollarse con los recursos y condiciones disponibles.
                td Identificación de proveedores locales y establecimiento de acuerdos iniciales.
              tr
                td Mediano plazo
                td Acciones que requieren coordinación, formación o ajustes operativos.
                td Incorporación de procedimientos y fortalecimiento de capacidades.
              tr
                td Largo plazo
                td Procesos que necesitan continuidad, cooperación y seguimiento prolongado.
                td Participación en iniciativas territoriales de recuperación ecológica.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Programación de actividades

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        img(src='@/assets/curso/tema4/11.png')

    p.mb-5 La programación permite organizar las acciones en un orden temporal, estableciendo responsables, recursos y condiciones necesarias para su ejecución. También facilita identificar las actividades que deben desarrollarse previamente y aquellas que pueden realizarse de manera simultánea.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .cajon.color-acento-contenido.p-lg-5.p-4.mb-0
          p.mb-0 Por ejemplo, antes de incorporar productores locales a un proceso de abastecimiento, puede ser necesario identificar proveedores, evaluar condiciones de calidad y concertar acuerdos comerciales.

    p.mb-0 Asimismo, la programación debe incluir momentos para registrar avances, revisar el cumplimiento de los compromisos y realizar los ajustes necesarios.


    separador
    #t_4_6.titulo-segundo.mb-5
      h2 4.6 Criterios de priorización de prácticas regenerativas

    p.mb-4 La priorización consiste en seleccionar las prácticas que deben implementarse inicialmente, teniendo en cuenta las necesidades del territorio, los objetivos establecidos y las condiciones disponibles para su desarrollo.

    p.mb-4 En los servicios turísticos pueden identificarse diversas oportunidades de intervención. Sin embargo, no todas presentan el mismo nivel de pertinencia, viabilidad o contribución esperada. Por esta razón, es necesario establecer criterios que faciliten la toma de decisiones y permitan orientar los esfuerzos hacia iniciativas responsables y acordes con las capacidades del prestador.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 12.
          | Criterios de priorización de prácticas regenerativas
        .tabla-a.tab12.mb-0
          table
            thead
              tr
                th Criterio
                th Descripción
            tbody
              tr
                td Pertinencia territorial
                td Relación de la práctica con las necesidades y potencialidades del territorio.
              tr
                td Contribución esperada
                td Posibilidad de fortalecer condiciones ambientales, socioculturales o económicas.
              tr
                td Viabilidad técnica
                td Disponibilidad de conocimientos, procedimientos y condiciones para desarrollar la acción.
              tr
                td Viabilidad económica
                td Disponibilidad de recursos financieros y posibilidades de sostenimiento.
              tr
                td Participación de actores
                td Existencia de interés, capacidades y acuerdos de cooperación.
              tr
                td Cumplimiento normativo
                td Correspondencia con las disposiciones y requisitos aplicables.
              tr
                td Temporalidad
                td Relación entre los tiempos requeridos y las condiciones de ejecución.
              tr
                td Seguimiento
                td Posibilidad de establecer indicadores y medios de verificación.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema4/12.png')
      .col-lg-9
        p.mb-4 La aplicación de estos criterios permite comparar las alternativas identificadas y seleccionar aquellas que presentan mejores condiciones para su implementación. Por ejemplo, un establecimiento turístico puede priorizar una iniciativa de abastecimiento local cuando cuenta con proveedores disponibles, acuerdos de cooperación y recursos suficientes para establecer relaciones comerciales responsables.
        p.mb-4 La priorización no significa descartar las demás oportunidades, sino organizar su desarrollo de acuerdo con las necesidades, los recursos y los compromisos establecidos.
        p.mb-0 En conjunto, la definición de objetivos, acciones, responsables, recursos, tiempos y criterios de priorización permite estructurar la gestión regenerativa de manera organizada. Su aplicación favorece la incorporación de prácticas pertinentes y facilita el seguimiento de sus contribuciones al fortalecimiento ambiental, sociocultural y económico del territorio.

    p.mb-5 Se invita a explorar el siguiente pódcast, un espacio para reflexionar sobre cómo los servicios turísticos pueden contribuir al fortalecimiento ambiental, sociocultural y económico de las comunidades mediante acciones planificadas y participativas. Descubra cómo pequeñas iniciativas pueden generar cambios positivos en el territorio y fortalecer las prácticas regenerativas en el sector turístico.

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-12
        img(src='@/assets/curso/tema4/13.png')
        .row.justify-content-center.g-0
          .col-lg-12
            .tarjeta.color-primario.p-4.rounded-0.h-100
              .tarjeta.bg-white.p-4.p-lg-5.h-100
                TarjetaAudio.color-acento-botones.mb-0(
                texto="Pódcast: Del turismo convencional al turismo regenerativo"
                :audio="require_src('@/assets/actividad/audio/end-game-success.mp3')"
              ).mb-0
                p.mb-0


</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
