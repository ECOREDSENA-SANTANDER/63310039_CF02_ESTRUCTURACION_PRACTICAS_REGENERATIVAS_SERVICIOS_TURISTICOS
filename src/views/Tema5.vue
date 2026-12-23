<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Gestión participativa para la regeneración turística
      
    separador
    #t_5_1.titulo-segundo.mb-5
      h2 5.1 Actores territoriales vinculados con la regeneración turística
    separador
    #t_5_2.titulo-segundo.mb-5
      h2 5.2 Reconocimiento de saberes locales
    separador
    #t_5_3.titulo-segundo.mb-5
      h2 5.3 Estrategias de participación para la regeneración turística
    separador
    #t_5_4.titulo-segundo.mb-5
      h2 5.4 Coordinación y articulación institucional



    .tit.mb-5(data-aos="fade-left")
      img(:src="require_src('@/assets/curso/tema1/sub.svg')")
      h3.mb-0 

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
