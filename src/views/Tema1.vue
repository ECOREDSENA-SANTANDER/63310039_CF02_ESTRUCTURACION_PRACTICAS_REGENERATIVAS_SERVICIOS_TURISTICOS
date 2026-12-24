<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Servicios turísticos y su relación con el territorio
    
    .row.g-0.align-items-stretch.mb-5
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema1/1.png')
      .col(data-aos="fade-left")
        .bg2.h-100.p-4.cen
          img.img-t.mb-4.mx-lg-2(src='@/assets/curso/tema1/2.svg')
          p.mb-4.mx-lg-2 Los servicios turísticos desempeñan un papel fundamental en el funcionamiento de los destinos, debido a que facilitan el desplazamiento, la permanencia y el desarrollo de experiencias de los visitantes. Su prestación involucra diferentes actividades económicas, recursos, procesos operativos y relaciones con actores locales, los cuales interactúan con las condiciones ambientales, socioculturales y económicas del territorio.
          p.mb-0.mx-lg-2 Desde la perspectiva de la sostenibilidad, los servicios turísticos requieren una gestión orientada a prevenir y reducir impactos negativos, utilizar responsablemente los recursos y favorecer el bienestar de las comunidades receptoras. No obstante, el enfoque regenerativo amplía esta perspectiva al considerar las oportunidades que tienen las actividades turísticas para contribuir al fortalecimiento de los sistemas naturales, las relaciones comunitarias y las capacidades productivas locales.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-7
        p.mb-4 Comprender las características de los servicios turísticos y sus relaciones con el territorio permite identificar oportunidades para incorporar prácticas regenerativas pertinentes, de acuerdo con las condiciones operativas, los recursos disponibles y las necesidades de los actores involucrados.
        p.mb-0 Es importante diferenciar las prácticas sostenibles de las regenerativas; mientras las primeras buscan prevenir o reducir los impactos negativos y promover el uso responsable de los recursos, las prácticas regenerativas procuran contribuir al fortalecimiento y la recuperación de las capacidades ambientales, socioculturales y económicas del territorio. Por tanto, su planificación requiere reconocer las necesidades territoriales y establecer acciones que generen aportes verificables a los sistemas naturales y humanos.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/3.png')

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Relación entre los servicios turísticos y la experiencia del visitante

    .row.justify-content-center.align-items-end.mb-5
      .col-lg-3.d-none.d-lg-block
        img(src='@/assets/curso/tema1/4.png')
      .col-lg-9
        p.mb-4 La experiencia turística comprende diferentes momentos en los que el visitante interactúa con los servicios disponibles en el destino. Estas interacciones influyen en la percepción de calidad, seguridad, accesibilidad y satisfacción, así como en las relaciones que se establecen con el entorno y las comunidades locales.
        .row.g-0.align-items-stretch.mb-0
          .col-lg-auto.foto-pc(data-aos="fade-right")
            img.img-t(src='@/assets/curso/tema1/5.svg')
          .col(data-aos="fade-left")
            .bg3.h-100.p-4.cen
              p.mb-0 Por ejemplo, una experiencia de turismo de naturaleza puede integrar transporte, alojamiento rural, alimentación, guianza e interpretación ambiental. Aunque cada servicio desarrolla procesos operativos específicos, todos mantienen relaciones con el territorio y pueden generar efectos ambientales, socioculturales y económicos.

    p.mb-0 Desde el enfoque regenerativo, estas relaciones representan oportunidades para fortalecer prácticas de abastecimiento local, participación comunitaria, protección del patrimonio, restauración ecológica y cooperación entre actores.


    separador
    #t_1_1.titulo-segundo.mb-5
      h2 1.1 Tipologías de servicios turísticos

    p.mb-4 Los servicios turísticos pueden clasificarse de acuerdo con la función que cumplen durante el desplazamiento, la permanencia y el desarrollo de actividades de los visitantes. Esta clasificación permite reconocer sus características operativas y las posibilidades de incorporar prácticas regenerativas.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 1.
          | Tipologías de servicios turísticos, características y ejemplos
        .tabla-a.tab1.mb-0
          table
            thead
              tr
                th Tipología
                th Características principales
                th Ejemplos
            tbody
              tr
                td Alojamiento turístico
                td Facilita la permanencia temporal de visitantes mediante instalaciones y servicios de hospedaje.
                td Hoteles, hostales, alojamientos rurales y establecimientos de hospedaje.
              tr
                td Gastronomía y alimentación
                td Comprende la preparación, comercialización y suministro de alimentos y bebidas.
                td Restaurantes, establecimientos gastronómicos y servicios de alimentación turística.
              tr
                td Transporte turístico
                td Facilita el desplazamiento de visitantes entre lugares de origen, destinos y atractivos.
                td Transporte terrestre turístico y servicios de movilidad para recorridos.
              tr
                td Intermediación turística
                td Organiza, comercializa o facilita la contratación de servicios y experiencias turísticas.
                td Agencias de viajes y operadores turísticos.
              tr
                td Guianza turística
                td Orienta, acompaña e interpreta recursos y atractivos durante el desarrollo de recorridos.
                td Servicios de guianza cultural, de naturaleza y especializada.
              tr
                td Recreación y experiencias turísticas
                td Desarrolla actividades de esparcimiento, conocimiento e interacción con el entorno.
                td Experiencias rurales, culturales, de bienestar y turismo de naturaleza.

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-12
        .cajon.color-acento-contenido.p-lg-5.p-4.mb-0
          p.mb-0 Esta clasificación tiene una finalidad pedagógica y permite reconocer la diversidad de servicios relacionados con la actividad turística. Es importante precisar que no todas las actividades mencionadas corresponden necesariamente a prestadores de servicios turísticos sujetos a las mismas obligaciones legales. En Colombia, la identificación de estos prestadores y los requisitos de inscripción en el Registro Nacional de Turismo (RNT) deben realizarse de acuerdo con la normativa vigente y las condiciones aplicables a cada actividad.


    separador
    #t_1_2.titulo-segundo.mb-5
      h2 1.2 Características de los servicios turísticos
    
    p.mb-5 Los servicios turísticos presentan características que influyen en su planificación, organización, prestación y evaluación. Reconocerlas permite comprender las condiciones bajo las cuales pueden incorporarse prácticas regenerativas.

    .row.justify-content-center.mb-lg-5.mb-4(data-aos="fade-right")
      .col-md-6.col-lg-4.mb-lg-0.mb-md-4.mb-4
        .tarjeta-avatar
          img(src='@/assets/curso/tema1/6.svg' alt='')
          .tarjeta.color-b.text-center
            .p-4
              h4.mt-3 Intangibilidad
              p.mb-0 Una parte importante del servicio está relacionada con experiencias, atención, conocimientos e interacciones que no pueden evaluarse completamente antes de su prestación.
      .col-md-6.col-lg-4.mb-lg-0.mb-md-4.mb-4
        .tarjeta-avatar
          img(src='@/assets/curso/tema1/7.svg' alt='')
          .tarjeta.color-b.text-center
            .p-4
              h4.mt-3 Simultaneidad
              p.mb-0 En numerosos servicios turísticos, la prestación y el consumo ocurren al mismo tiempo, mediante la interacción entre personal y visitantes.
      .col-md-6.col-lg-4.mb-lg-0.mb-md-0.mb-4
        .tarjeta-avatar
          img(src='@/assets/curso/tema1/8.svg' alt='')
          .tarjeta.color-b.text-center
            .p-4
              h4.mt-3 Variabilidad
              p.mb-0 La calidad y las condiciones de prestación pueden cambiar según el personal, la demanda, el entorno y las circunstancias operativas.

    .row.justify-content-center.mb-0(data-aos="fade-left")
      .col-md-6.col-lg-4.mb-lg-0.mb-md-4.mb-4
        .tarjeta-avatar
          img(src='@/assets/curso/tema1/9.svg' alt='')
          .tarjeta.color-b.text-center
            .p-4
              h4.mt-3 Perecibilidad
              p.mb-0 La capacidad de prestación no utilizada en un momento determinado generalmente no puede almacenarse para su aprovechamiento posterior.
      .col-md-6.col-lg-4.mb-lg-0.mb-md-4.mb-4
        .tarjeta-avatar
          img(src='@/assets/curso/tema1/10.svg' alt='')
          .tarjeta.color-b.text-center
            .p-4
              h4.mt-3 Interdependencia
              p.mb-0 La experiencia turística depende de la articulación entre diferentes servicios, actores, infraestructuras y condiciones del destino.
      .col-md-6.col-lg-4.mb-lg-0.mb-md-0.mb-0
        .tarjeta-avatar
          img(src='@/assets/curso/tema1/11.svg' alt='')
          .tarjeta.color-b.text-center
            .p-4
              h4.mt-3 Vinculación territorial
              p.mb-0 La prestación se relaciona con los recursos naturales, el patrimonio cultural, las actividades económicas y las dinámicas sociales del lugar.


    separador
    #t_1_3.titulo-segundo.mb-5
      h2 1.3 Componentes de los servicios turísticos

    p.mb-5 Los servicios turísticos requieren la integración de diferentes componentes que permiten organizar las actividades, atender las necesidades de los visitantes y garantizar condiciones adecuadas durante su prestación. Estos componentes comprenden elementos humanos, físicos, tecnológicos, organizativos y territoriales, cuya articulación influye en la calidad del servicio y en sus relaciones con el entorno.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .bloque-texto-g.bloque-texto-g--inverso.color-acento-c.p-4.p-lg-5.mb-0
          .bloque-texto-g__img(
            :style="{'background-image': `url(${require_src('@/assets/curso/tema1/12.png')})`}"
          )
          .bloque-texto-g__texto.p-lg-5.p-4
            p.mb-0 Desde el enfoque regenerativo, reconocer estos componentes facilita la identificación de oportunidades para fortalecer el uso responsable de los recursos, mejorar las relaciones con las comunidades locales y promover acciones que contribuyan a las capacidades de recuperación y renovación del territorio.
    
    p.mb-4 Los componentes de un servicio turístico no funcionan de manera aislada. Por el contrario, mantienen relaciones de interdependencia que deben considerarse al momento de organizar procesos, establecer responsabilidades y proyectar prácticas regenerativas.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 2.
          | Componentes de los servicios turísticos
        .tabla-a.tab2.mb-0
          table
            thead
              tr
                th Componente
                th Descripción
                th Ejemplo de aplicación
            tbody
              tr
                td Talento humano
                td Personas que intervienen en la organización, operación, atención y evaluación del servicio.
                td Personal de alojamiento, guías de turismo, cocineros y operadores.
              tr
                td Infraestructura y equipamiento
                td Instalaciones, espacios, mobiliario y equipos necesarios para prestar el servicio.
                td Habitaciones, cocinas, senderos habilitados y equipos de seguridad.
              tr
                td Recursos naturales y culturales
                td Elementos del territorio que se relacionan con la prestación de los servicios turísticos y contribuyen al desarrollo de experiencias, considerando su conservación, protección y valoración.
                td Paisajes, ecosistemas, patrimonio cultural y conocimientos tradicionales de las comunidades locales.
              tr
                td Recursos tecnológicos
                td Herramientas y sistemas utilizados para organizar información y apoyar la operación.
                td Plataformas de reservas, registros digitales y sistemas de seguimiento.
              tr
                td Procesos operativos
                td Actividades organizadas que permiten desarrollar el servicio de acuerdo con procedimientos establecidos.
                td Reservas, recepción, preparación, prestación y evaluación del servicio.
              tr
                td Proveedores y aliados
                td Personas y organizaciones que suministran productos, servicios o apoyo a la operación.
                td Productores agropecuarios, transportadores y organizaciones comunitarias.
              tr
                td Gestión administrativa
                td Actividades relacionadas con la planificación, coordinación, asignación de recursos y seguimiento.
                td Programación de actividades, control de recursos y evaluación de resultados.

    p.mb-0 Es importante reconocer que algunos componentes, como los recursos naturales y culturales, forman parte del territorio y no necesariamente pertenecen a los prestadores turísticos. Su relación con la prestación del servicio requiere considerar las condiciones de acceso, conservación y protección, así como la participación de las comunidades vinculadas. Desde el enfoque regenerativo, esta relación permite identificar oportunidades para fortalecer el patrimonio natural y cultural y contribuir al bienestar del territorio.


    separador
    #t_1_4.titulo-segundo.mb-5
      h2 1.4 Procesos operativos de los servicios turísticos

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-7
        p.mb-3 Los procesos operativos corresponden al conjunto de actividades organizadas que permiten preparar, desarrollar y evaluar la prestación de un servicio turístico. Su estructuración facilita la asignación de responsabilidades, la utilización de recursos y el cumplimiento de condiciones de calidad, seguridad y sostenibilidad.
        p.mb-3 Aunque los procedimientos pueden variar según la tipología del servicio, generalmente comprenden etapas relacionadas con la planificación, preparación, prestación, cierre y evaluación.
        p.mb-0 El análisis de estos procesos permite identificar momentos en los que pueden incorporarse acciones para reducir presiones sobre el entorno, fortalecer relaciones con actores locales y contribuir al mejoramiento de las condiciones territoriales.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema1/13.png')

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Figura 1.
          | Etapas generales del proceso operativo
        .bg4.p-lg-5.p-4
          img.img-a.img-t(src='@/assets/curso/tema1/14.svg', alt='Flujo vertical de cinco etapas: planificación, preparación de recursos, prestación del servicio, cierre de actividades y evaluación de resultados para la mejora.')

    p.mb-0 Esta secuencia representa una organización general que puede adaptarse a las particularidades de los servicios turísticos; en la práctica, algunas actividades se desarrollan simultáneamente y requieren coordinación permanente entre responsables, proveedores y visitantes.


    separador
    #t_1_5.titulo-segundo.mb-5
      h2 1.5 Recursos utilizados en la prestación de servicios turísticos

    p.mb-5 La prestación de los servicios turísticos requiere diferentes recursos que permiten organizar las actividades, atender las necesidades de los visitantes y garantizar el funcionamiento de los establecimientos. Estos recursos se clasifican en humanos, naturales, materiales, financieros, tecnológicos, culturales y organizativos. Cada uno cumple una función específica y su adecuada gestión contribuye a la calidad del servicio y al aprovechamiento responsable de las capacidades del territorio.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        img(src='@/assets/curso/tema1/15.png')

    .row.mb-5(data-aos="fade-right")
      .col-lg-12
        ul.lista-ul.mb-0
          li.d-flex.mb-4
            i.fas.fa-location-dot
            p.mb-0 Los #[b recursos humanos] corresponden a las personas que participan en la prestación del servicio, cuyos conocimientos, habilidades y experiencia son fundamentales para desarrollar las actividades turísticas. Incluyen al personal administrativo, operativo y a los guías de turismo.
          li.d-flex.mb-4
            i.fas.fa-location-dot
            p.mb-0 Los #[b recursos naturales] comprenden elementos y condiciones del entorno, como el agua, el suelo, la biodiversidad, los paisajes y las condiciones climáticas, que influyen en el desarrollo de las experiencias turísticas.
          li.d-flex.mb-4
            i.fas.fa-location-dot
            p.mb-0 Los #[b recursos materiales] son los bienes físicos e insumos necesarios para la operación, entre ellos, equipos, mobiliario, utensilios y herramientas de trabajo. 
          li.d-flex.mb-4
            i.fas.fa-location-dot
            p.mb-0 Los #[b recursos financieros] corresponden a los medios económicos destinados al funcionamiento, mantenimiento e inversión en los servicios turísticos, como los presupuestos operativos y los fondos para mejorar las instalaciones.
          li.d-flex.mb-4
            i.fas.fa-location-dot
            p.mb-0 Los #[b recursos tecnológicos] incluyen herramientas digitales que facilitan la organización, comunicación y seguimiento de las actividades, como sistemas de reservas, aplicaciones y registros electrónicos.
          li.d-flex.mb-4
            i.fas.fa-location-dot
            p.mb-0 Los #[b recursos culturales] comprenden los conocimientos, tradiciones y expresiones patrimoniales del territorio, entre ellos, los saberes gastronómicos, las prácticas tradicionales y los relatos locales, que enriquecen las experiencias turísticas y contribuyen a la valoración de la identidad cultural. Su incorporación en los servicios turísticos debe considerar la protección del patrimonio, el respeto por los derechos de las comunidades y su participación en las decisiones relacionadas con el uso de estos recursos.
          li.d-flex.mb-0
            i.fas.fa-location-dot
            p.mb-0 Los #[b recursos organizativos] corresponden a las capacidades y mecanismos que permiten planificar, coordinar y articular las actividades entre los actores involucrados. Incluyen procedimientos de trabajo, acuerdos de cooperación y redes de proveedores que favorecen el funcionamiento de los servicios turísticos.

    p.mb-0 Desde el enfoque regenerativo, la gestión de estos recursos no se limita a garantizar la prestación del servicio, sino que busca identificar oportunidades para fortalecer las capacidades ambientales, socioculturales y económicas del territorio. Por ejemplo, un alojamiento rural puede aprovechar responsablemente el agua, contratar personal de la comunidad, adquirir productos de proveedores locales e incorporar saberes tradicionales en sus experiencias. De esta manera, la articulación de los recursos puede contribuir tanto al mejoramiento del servicio como al bienestar de las comunidades y al cuidado del entorno.


    separador
    #t_1_6.titulo-segundo.mb-5
      h2 1.6 Relación entre los servicios turísticos y el territorio

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-8
        p.mb-4 Los servicios turísticos mantienen relaciones permanentes con el territorio donde se desarrollan, debido a que utilizan recursos, requieren infraestructura, generan actividades económicas e interactúan con comunidades, instituciones y ecosistemas.
        p.mb-4 Estas relaciones pueden producir efectos positivos o negativos, dependiendo de las características del servicio, la intensidad de uso, las decisiones operativas y las condiciones territoriales.
        .bg1.p-lg-5.p-4
          p.mb-0.mt-lg-2.mb-lg-2 Comprender estas interacciones permite reconocer oportunidades para fortalecer las capacidades ecológicas, socioculturales y económicas del lugar, mediante prácticas articuladas con las necesidades y potencialidades identificadas.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema1/16.png')

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Dimensiones de la relación territorial

    p.mb-4 Las relaciones entre los servicios turísticos y el territorio se presentan en cuatro dimensiones que permiten identificar oportunidades de regeneración ambiental, sociocultural, económica e institucional, como se indica en la siguiente tabla:

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 3.
          | Relaciones entre los servicios turísticos y el territorio
        .tabla-a.tab3.mb-0
          table
            thead
              tr
                th Dimensión
                th Relación con el servicio turístico
                th Oportunidad de regeneración
            tbody
              tr
                td Ambiental
                td Utilización de agua, energía, suelo, materiales y espacios naturales.
                td Contribuir a procesos de recuperación ecológica y gestión responsable de recursos.
              tr
                td Sociocultural
                td Interacción con comunidades, patrimonio, conocimientos e identidades locales.
                td Fortalecer la transmisión de saberes, la participación y la valoración cultural.
              tr
                td Económica
                td Generación de empleo, contratación de proveedores y circulación de ingresos.
                td Fortalecer encadenamientos productivos y relaciones económicas territoriales.
              tr
                td Institucional y organizativa
                td Articulación con autoridades, organizaciones y mecanismos de gobernanza.
                td Promover acuerdos, cooperación y corresponsabilidad entre actores.
        

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
