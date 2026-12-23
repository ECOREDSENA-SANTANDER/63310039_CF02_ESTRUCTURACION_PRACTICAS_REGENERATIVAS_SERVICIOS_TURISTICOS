<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 6
      h1 Seguimiento y mejora de las prácticas regenerativas
      


    separador
    #t_6_1.titulo-segundo.mb-5
      h2 6.1 Indicadores para el seguimiento de prácticas regenerativas
    separador
    #t_6_2.titulo-segundo.mb-5
      h2 6.2 Metas para las prácticas regenerativas
    separador
    #t_6_3.titulo-segundo.mb-5
      h2 6.3 Evidencias y medios de verificación
    separador
    #t_6_4.titulo-segundo.mb-5
      h2 6.4 Instrumentos de registro y seguimiento


    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 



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
