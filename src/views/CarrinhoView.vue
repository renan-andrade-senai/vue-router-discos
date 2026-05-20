<script setup lang="ts">
import { useStore } from '@/stores/store';

const store = useStore()
</script>

<template>
  <div class="container py-5">
    <h1 class="fw-bold mb-4">
      <i class="bi bi-cart3 text-warning me-2"></i>Meu Carrinho
    </h1>

    <div v-if="store.quantidadeItens < 1" class="row justify-content-center">
      <div class="col-12 col-lg-8 text-center py-5">

        <i class="bi bi-cart-x display-1 text-muted mb-4 d-block"></i>
        <h4 class="text-muted mb-3">Seu carrinho está vazio</h4>
        <p class="text-muted mb-4">
          Que tal explorar nosso catálogo e encontrar um clássico?
        </p>

        <RouterLink to="/" class="btn btn-warning btn-lg fw-bold px-5">
          <i class="bi bi-music-note-list me-2"></i>
          Explorar catálogo
        </RouterLink>

      </div>
    </div>
    <div v-else class="row justify-content-center">
        <ol class="list-group list-group-numbered mb-4">
            <li v-for="album in store.carrinho" :key="album.id" class="list-group-item">
                <img :src="album.imagem" class="rounded mx-2" style="height:3em;">
                {{ album.titulo }}
            </li>
        </ol>
    </div>
  </div>
</template>