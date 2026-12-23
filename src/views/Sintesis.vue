<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    p.mb-5 El siguiente esquema conceptual integra seis ejes temáticos relacionados con la estructuración de prácticas regenerativas en los servicios turísticos: relación con el territorio, fundamentos regenerativos, normativa y lineamientos técnicos, gestión regenerativa, participación de actores y seguimiento y mejora. Estos contenidos orientan la planificación de acciones pertinentes, considerando las condiciones territoriales, los recursos disponibles, la participación comunitaria y los mecanismos de evaluación, con el propósito de fortalecer las capacidades ambientales, socioculturales y económicas del territorio

    .row.justify-content-center
      .col-lg-12.mb-5
        figure
          img(src="@/assets/curso/sintesis.svg", alt="Mapa conceptual de seis ejes sobre prácticas regenerativas en servicios turísticos: territorio, fundamentos, normativa, gestión, participación y seguimiento para la mejora.")
      .col-auto
        a.anexo.mb-0(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
