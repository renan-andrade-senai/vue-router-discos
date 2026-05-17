<script setup lang="ts">
import type Album from '@/interfaces/Album';
import { type PropType } from 'vue';
defineProps({
    album: {
        type: Object as PropType<Album>,
        required: true
    }
})
</script>

<template>
    <!-- https://getbootstrap.com/docs/5.3/components/card/#example -->
    <div class="card h-100 shadow-sm border-0">
          <img :src="album.imagem" :alt="album.titulo" class="card-img-top"/>
          <div class="card-body">
            <h6 class="card-title fw-bold mb-1">{{ album.titulo }}</h6>
            <p class="text-muted small mb-1">
              <i class="bi bi-person me-1"></i>{{ album.artista }}
            </p>
            <p class="text-muted small mb-1">
              <i class="bi bi-person me-1"></i>{{ album.genero }}
            </p>
            <p class="text-muted small mb-3">
              <i class="bi bi-calendar me-1"></i>{{ album.ano }}
            </p>

            <div class="mt-auto">
              <p class="text-success fw-bold fs-5 mb-3">
                R$ {{ album.preco }}
              </p>

              <!-- ✏️ RouterLink adicionado ao vivo para demonstrar navegação com parâmetro -->
              <RouterLink :to="`/album/${album.id}`" class="btn btn-dark w-100">
                <i class="bi bi-eye me-2"></i>Ver detalhes
              </RouterLink>
            </div>
          </div>
        </div>
</template>

<style scoped>
img {
    height: 240px; 
    object-fit: cover;
}
</style>