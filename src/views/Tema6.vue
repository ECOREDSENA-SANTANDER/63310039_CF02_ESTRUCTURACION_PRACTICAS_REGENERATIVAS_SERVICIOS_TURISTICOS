<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 6
      h1 Seguimiento y mejora de las prácticas regenerativas
      
    .row.g-0.align-items-stretch.mb-0
      .col-auto.foto-pc(data-aos="fade-right")
        img.img-t.d-block(src='@/assets/curso/tema6/1.png')
      .col(data-aos="fade-left")
        .bg5.h-100.p-4.cen
          img.img-t.mb-4.mx-lg-2(src='@/assets/curso/tema6/2.svg')
          p.mb-4.mx-lg-2 El seguimiento de las prácticas regenerativas permite verificar el desarrollo de las actividades y valorar los avances frente a los objetivos establecidos. En los servicios turísticos, este proceso requiere recopilar información confiable sobre las acciones implementadas, los resultados obtenidos y las dificultades que pueden afectar su cumplimiento.
          p.mb-0.mx-lg-2 Para organizar este proceso, es necesario definir indicadores, establecer metas, seleccionar medios de verificación y utilizar instrumentos de registro. La información recopilada facilita la toma de decisiones y la identificación de oportunidades de mejora, considerando las características del servicio turístico y las condiciones del territorio.


    separador
    #t_6_1.titulo-segundo.mb-5
      h2 6.1 Indicadores para el seguimiento de prácticas regenerativas

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema6/3.png')
      .col-lg-7
        p.mb-4 Los indicadores son medidas cualitativas o cuantitativas que permiten valorar el avance de las prácticas regenerativas respecto a los objetivos establecidos. Su selección debe considerar los resultados esperados, la disponibilidad de información y las posibilidades de seguimiento del prestador turístico.
        p.mb-4 Un indicador debe ser claro, pertinente y verificable. Además, debe contar con una unidad de medida o un criterio de valoración que permita interpretar los resultados obtenidos.
        p.mb-0 Según su propósito, los indicadores pueden utilizarse para verificar la ejecución de actividades, identificar productos obtenidos o valorar resultados. Por ejemplo, el número de jornadas realizadas permite comprobar la ejecución de una actividad, mientras que el porcentaje de compras a proveedores locales facilita evaluar cambios en las relaciones de abastecimiento.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Indicadores según las dimensiones regenerativas

    p.mb-4 Los indicadores pueden relacionarse con las dimensiones ambiental, sociocultural y económica. Su aplicación permite obtener información sobre distintos aspectos de las prácticas desarrolladas.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 18.
          | Ejemplos de indicadores para el seguimiento de prácticas regenerativas
        .tabla-a.tab18.mb-0
          table
            thead
              tr
                th Dimensión
                th Práctica
                th Indicador
                th Unidad de medida
            tbody
              tr
                td Ambiental
                td Aprovechamiento de residuos orgánicos.
                td Proporción de residuos orgánicos aprovechados respecto al total generado.
                td Porcentaje
              tr
                td Ambiental
                td Recuperación ecológica.
                td Actividades de seguimiento realizadas conforme al plan técnico.
                td Número
              tr
                td Sociocultural
                td Participación de portadores de saberes locales.
                td Experiencias desarrolladas mediante acuerdos concertados.
                td Número
              tr
                td Sociocultural
                td Cooperación territorial.
                td Acuerdos de colaboración activos y con seguimiento.
                td Número
              tr
                td Económica
                td Vinculación de proveedores locales.
                td Participación de las compras locales en el abastecimiento.
                td Porcentaje
              tr
                td Económica
                td Fortalecimiento de relaciones comerciales.
                td Proveedores locales con relaciones comerciales vigentes durante el periodo.
                td Número

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Cálculo de indicadores cuantitativos

    p.mb-4 Los indicadores cuantitativos permiten expresar resultados mediante cantidades, porcentajes o relaciones entre variables. Para calcularlos, es necesario definir los datos que se utilizarán y el periodo de evaluación.

    p.mb-5 Por ejemplo, un establecimiento gastronómico puede determinar el porcentaje de aprovechamiento de residuos orgánicos mediante la siguiente fórmula:

    .row.justify-content-center.align-items-center.mb-0(data-aos="fade-left")
      .col-lg-12
        .cajon.color-ace.p-lg-5.p-4.mb-0
          h4.mb-4.text-center Porcentaje de aprovechamiento = (Residuos orgánicos aprovechados / Total de residuos orgánicos generados) × 100
          p.mb-4.text-center Si durante un mes se generan 250 kilogramos de residuos orgánicos y se aprovechan 175 kilogramos, el cálculo será:
          h4.mb-4.text-center (175 / 250) × 100 = 70 %
          p.mb-4 Este resultado indica que el establecimiento aprovechó el 70 % de los residuos orgánicos generados durante el periodo. Sin embargo, el indicador no demuestra por sí mismo una contribución regenerativa, ya que esta debe valorarse considerando las condiciones de aprovechamiento y los resultados asociados.
          p.mb-0 Los indicadores cualitativos, por su parte, permiten valorar aspectos como la calidad de la participación, la cooperación y el cumplimiento de acuerdos. Para ello, pueden utilizarse entrevistas, registros de reuniones y criterios de valoración previamente establecidos.


    separador
    #t_6_2.titulo-segundo.mb-5
      h2 6.2 Metas para las prácticas regenerativas

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        img(src='@/assets/curso/tema6/4.png')

    p.mb-4 Las metas expresan los resultados que se espera alcanzar durante un periodo determinado. Su formulación permite establecer compromisos medibles y comparar los avances obtenidos durante el seguimiento.

    p.mb-4 Para definir una meta, es necesario reconocer la situación inicial, denominada línea base, y considerar las capacidades operativas, los recursos disponibles y las condiciones que pueden influir en su cumplimiento.

    p.mb-4 Por ejemplo, un alojamiento turístico que destina inicialmente el 20 % de sus compras a proveedores locales puede establecer una meta del 35 % para el siguiente año, siempre que existan condiciones de abastecimiento que permitan alcanzar ese resultado.

    p.mb-4 La siguiente tabla presenta ejemplos de la relación entre objetivos, indicadores y metas.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 19.
          | Relación entre objetivos, indicadores y metas de prácticas regenerativas
        .tabla-a.tab19.mb-0
          table
            thead
              tr
                th Objetivo
                th Indicador
                th Meta ilustrativa
            tbody
              tr
                td Fortalecer el aprovechamiento de residuos orgánicos.
                td Porcentaje de residuos orgánicos aprovechados.
                td Alcanzar el 70 % en doce meses.
              tr
                td Ampliar la participación de proveedores locales.
                td Porcentaje de compras realizadas a proveedores locales.
                td Pasar del 20 % al 35 % en un año.
              tr
                td Promover la participación de portadores de saberes locales.
                td Número de experiencias desarrolladas mediante acuerdos.
                td Desarrollar cuatro experiencias concertadas durante el año.
              tr
                td Fortalecer la cooperación territorial.
                td Número de acuerdos activos con seguimiento.
                td Mantener tres acuerdos durante el periodo establecido.

    p.mb-0 Las metas deben formularse de manera realista y guardar relación con los objetivos e indicadores seleccionados. También es importante establecer el periodo de cumplimiento y disponer de información que permita verificar los resultados.


    separador
    #t_6_3.titulo-segundo.mb-5
      h2 6.3 Evidencias y medios de verificación

    .row.justify-content-center.align-items-center.mb-0
      .col-lg-8
        p.mb-4 Las evidencias son los documentos, registros y otros elementos que respaldan la información obtenida durante el seguimiento. Su selección depende de las características de la práctica y del resultado que se pretende comprobar.
        p.mb-4 En los servicios turísticos pueden utilizarse actas de reuniones, registros de actividades, facturas, informes técnicos, fotografías autorizadas, entrevistas y formatos de control. Por ejemplo, las facturas y los registros de compras permiten verificar la participación de proveedores locales, mientras que los registros de aprovechamiento de residuos facilitan comprobar las cantidades gestionadas durante un periodo.
        p.mb-4 Es importante diferenciar las evidencias de ejecución de aquellas que demuestran resultados. Un registro de asistencia puede confirmar que se realizó una actividad formativa, pero no permite establecer por sí mismo si los participantes aplicaron los conocimientos adquiridos.
        p.mb-0 Los medios de verificación deben ser pertinentes, confiables y suficientes para respaldar la información reportada. Cuando involucren datos personales, imágenes o conocimientos comunitarios, su recopilación y utilización deben respetar las autorizaciones y disposiciones aplicables.
      .col-lg-4.d-none.d-lg-block
        img(src='@/assets/curso/tema6/5.png')


    separador
    #t_6_4.titulo-segundo.mb-5
      h2 6.4 Instrumentos de registro y seguimiento

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        img(src='@/assets/curso/tema6/6.png')

    p.mb-4 Los instrumentos de seguimiento permiten organizar los datos relacionados con las prácticas regenerativas y facilitar su evaluación periódica. Pueden utilizarse formatos impresos, hojas de cálculo o herramientas digitales, según las necesidades y capacidades del prestador turístico.

    p.mb-4 Una ficha de seguimiento constituye una herramienta práctica para integrar objetivos, indicadores, metas, resultados y evidencias en un mismo registro.

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Tabla 20.
          | Modelo básico de ficha de seguimiento
        .tabla-a.tab20.mb-0
          table
            thead
              tr
                th Campo
                th Información por registrar
            tbody
              tr
                td Nombre de la práctica
                td Denominación de la iniciativa.
              tr
                td Servicio turístico
                td Tipo de servicio turístico en el que se implementa la práctica.
              tr
                td Prestador del servicio turístico
                td Persona u organización responsable de la prestación del servicio.
              tr
                td Objetivo
                td Resultado que se pretende alcanzar.
              tr
                td Indicador
                td Medida cualitativa o cuantitativa utilizada para verificar los avances y valorar los resultados frente al objetivo establecido.
              tr
                td Línea base
                td Valor o condición inicial.
              tr
                td Meta
                td Resultado esperado y periodo establecido para alcanzarlo.
              tr
                td Resultado obtenido
                td Valor o condición registrada durante el periodo de evaluación.
              tr
                td Evidencia
                td Documento o registro que respalda la información.
              tr
                td Responsable del seguimiento
                td Persona encargada de recopilar, registrar y revisar la información.
              tr
                td Acción de mejora
                td Ajuste propuesto a partir del análisis de los resultados.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Análisis de resultados y acciones de mejora

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema6/7.png')
      .col-lg-7
        p.mb-4 El análisis de resultados consiste en comparar la información registrada con las metas establecidas para identificar avances, dificultades y posibles causas de incumplimiento. Esta revisión permite determinar si las actividades requieren ajustes o si es necesario modificar procedimientos para mejorar su desarrollo.
        p.mb-0 Por ejemplo, si un establecimiento turístico establece una meta de aprovechamiento del 70 % de residuos orgánicos y alcanza únicamente el 50 %, debe analizar las posibles causas. Estas pueden relacionarse con dificultades en la separación de residuos, limitaciones de infraestructura o ausencia de mecanismos adecuados de aprovechamiento. A partir de los resultados, puede proponer acciones como fortalecer los procedimientos de separación, orientar al personal o establecer acuerdos con gestores autorizados, según corresponda.

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 Mejora continua

    p.mb-4 La mejora continua consiste en utilizar los resultados del seguimiento para ajustar las prácticas y fortalecer su desarrollo. Este proceso puede organizarse mediante cuatro momentos:

    .row.justify-content-center.align-items-center.mb-5(data-aos="fade-left")
      .col-lg-12
        .titulo-sexto.mb-4
          h5 Figura 2.
          | Secuencia de acciones regenerativas
        .bg4.p-lg-5.p-4
          img.img-a.img-t(src='@/assets/curso/tema6/8.png', alt='Diagrama de mejora continua en cuatro etapas: planificar objetivos y metas, implementar acciones, verificar resultados y ajustar las actividades.')

    .row.justify-content-center.align-items-center.mb-0
      .col-lg-7
        p.mb-4 La aplicación de estos momentos permite mantener un proceso de seguimiento organizado y adaptar las acciones cuando cambian las condiciones del servicio o del territorio.
        p.mb-4 Es importante reconocer que algunos resultados regenerativos requieren periodos prolongados para verificarse y pueden depender de factores externos a las actividades turísticas. Por esta razón, las conclusiones del seguimiento deben corresponder con la información disponible y el alcance real de cada iniciativa.
        p.mb-0 Los indicadores, las metas, las evidencias y los instrumentos de seguimiento permiten comprobar los avances de las prácticas regenerativas y orientar decisiones de mejora. Su incorporación en la planificación contribuye a estructurar iniciativas verificables, pertinentes y acordes con las características de los servicios turísticos y las condiciones del territorio.
      .col-lg-5.d-none.d-lg-block
        img(src='@/assets/curso/tema6/9.png')


</template>

<script>
export default {
  name: 'Tema6',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
