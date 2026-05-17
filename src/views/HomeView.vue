<script setup lang="ts">
import { ref, onMounted } from 'vue'
import http from '@/http'
import type Album from '@/interfaces/Album'
import CardAlbum from '@/components/CardAlbum.vue'

const albuns = ref([] as Album[])
const carregando = ref(true)

async function carregaAlbuns() {
    const response = await http.get('/albuns')
    albuns.value = response.data
    carregando.value = false
}

onMounted(carregaAlbuns)
</script>

<template>
  <div class="container py-5">

    <h1 class="fw-bold mb-1">
      <i class="bi bi-music-note-list text-warning me-2"></i>Catálogo
    </h1>
    <p class="text-muted mb-4">{{ albuns.length }} discos disponíveis</p>

    <!-- GRID DE ÁLBUNS -->
    <div class="row g-4">
      <div v-for="album in albuns" :key="album.id" class="col-12 col-sm-6 col-lg-3">
        <CardAlbum :album="album"/>
      </div>
    </div>

  </div>
</template>



<style scoped>

</style>