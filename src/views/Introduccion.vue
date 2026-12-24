<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .row.fd1.fon.mb-lg-3.mb-4(data-aos="fade-down")
      .col-lg-12
        .row.justify-content-center.align-items-center.mb-0
          .col-lg-8
            .bg1.p-4.mb-lg-5.mb-4
              p.mb-0.mx-lg-3.mt-lg-3.mb-lg-3 Los servicios turísticos mantienen relaciones con las condiciones ambientales, socioculturales y económicas del territorio, por lo que requieren una gestión responsable que contribuya al fortalecimiento de sus capacidades. Desde esta perspectiva, el enfoque regenerativo promueve acciones que trascienden la reducción de impactos y favorecen el desarrollo de los sistemas naturales y humanos, considerando las particularidades territoriales, los procesos operativos y los lineamientos técnicos y normativos relacionados con sostenibilidad, calidad y seguridad.
            p.mb-0 En este contexto, el componente formativo aborda la planificación de prácticas regenerativas mediante la identificación de necesidades y oportunidades, la definición de objetivos, acciones, responsabilidades y recursos, así como la participación comunitaria y la articulación de actores. Además, incorpora herramientas de seguimiento, indicadores y acciones de mejora que permiten estructurar iniciativas viables y verificables, orientadas al fortalecimiento de las capacidades ambientales, socioculturales y económicas del territorio.
          .col-lg-4.d-none.d-lg-block
            img(src='@/assets/curso/intro/1.png')

    .row.justify-content-center.align-items-center           
      .col-lg-12
        figure
          .video
            iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption Video. ds


</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
