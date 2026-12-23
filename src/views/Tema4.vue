<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Gestión regenerativa en los servicios turísticos
      
    separador
    #t_4_1.titulo-segundo.mb-5
      h2 4.1 Objetivos de la gestión regenerativa
    separador
    #t_4_2.titulo-segundo.mb-5
      h2 4.2 Acciones de gestión regenerativa
    separador
    #t_4_3.titulo-segundo.mb-5
      h2 4.3 Responsables de la gestión regenerativa
    separador
    #t_4_4.titulo-segundo.mb-5
      h2 4.4 Recursos para la gestión regenerativa
    separador
    #t_4_5.titulo-segundo.mb-5
      h2 4.5 Temporalidad de las prácticas regenerativas
    separador
    #t_4_6.titulo-segundo.mb-5
      h2 4.6 Criterios de priorización de prácticas regenerativas

    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 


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
