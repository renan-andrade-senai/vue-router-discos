<script setup lang="ts">
import { ref, onMounted } from 'vue'

import { useRoute, useRouter } from 'vue-router'
import http from '@/http'
import type Album from '@/interfaces/Album'
import { useStore } from '@/stores/store'
import Toast from '@/components/Toast.vue'
import {Toast as ToastBs} from 'bootstrap';


const route = useRoute()
const router = useRouter()

const store = useStore()

const album = ref<Album | null>(null)

async function carregaAlbum() {
    const id = route.params.id
    const response = await http.get(`/albuns/${id}`)
    album.value = response.data
}
onMounted(carregaAlbum)

function adicionarAoCarrinho(){
  store.adicionarCarrinho(album.value!)
  const toastEl = document.getElementById('liveToast')
  const toast = ToastBs.getOrCreateInstance(toastEl!)
  console.log(toast)
  if (toast) {
    toast.show()
  }
}

function voltarParaCatalogo() {
  router.push('/')
}

</script>

<template>
  <div class="container py-5">

    <!-- ÁLBUM NÃO ENCONTRADO -->
    <div v-if="!album" class="text-center py-5">
      <i class="bi bi-emoji-frown display-1 text-muted"></i>
      <h3 class="mt-3">Álbum não encontrado</h3>
      <p class="text-muted">O ID informado não existe no catálogo.</p>
      <button class="btn btn-dark mt-2" @click="voltarParaCatalogo">
        ← Voltar ao catálogo
      </button>
    </div>

    <!-- DETALHE DO ÁLBUM -->
    <div v-else>

      <div class="row g-5 align-items-start">

        <!-- CAPA DO ÁLBUM -->
        <div class="col-12 col-md-4 text-center">
          <img :src="album.imagem" :alt="album.titulo" class="img-fluid rounded shadow-lg"/>
          <div class="mt-3">
            <span class="badge bg-warning text-dark fs-6 px-3 py-2">
              {{ album.genero }}
            </span>
          </div>
        </div>

        <!-- INFORMAÇÕES DO ÁLBUM -->
        <div class="col-12 col-md-8">
          <h1 class="fw-bold display-6 mb-1">{{ album.titulo }}</h1>

          <p class="fs-5 text-muted mb-3">
            <i class="bi bi-person-circle me-1"></i>
            {{ album.artista }} - {{ album.ano }}
          </p>

          <p class="lead mb-4">{{ album.descricao }}</p>

          <!-- FAIXAS -->
          <h5 class="fw-bold mb-3">
            <i class="bi bi-list-ol text-warning me-2"></i>Faixas
          </h5>
          
          <!-- https://getbootstrap.com/docs/5.3/components/list-group/#numbered -->
          <ol class="list-group list-group-numbered mb-4">
            <li v-for="faixa in album.faixas" :key="faixa" class="list-group-item">
              <i class="bi bi-music-note text-warning"></i>
              {{ faixa }}
            </li>
          </ol>

          <!-- ESTOQUE E PREÇO -->
          <div class="d-flex align-items-center gap-4 mb-4">
            <span class="display-6 fw-bold text-success">
              R$ {{ album.preco }}
            </span>
            <span class="badge bg-success">
              <i class="bi bi-box me-1"></i>
              {{  `${album.estoque} em estoque` }}
            </span>
          </div>

          <!-- AÇÕES -->
          <div class="d-flex gap-3 flex-wrap">
            <button @click="adicionarAoCarrinho" class="btn btn-warning btn-lg fw-bold px-4">
              <i class="bi bi-cart-plus me-2"></i>Adicionar ao carrinho
            </button>
            <button class="btn btn-outline-dark btn-lg" @click="voltarParaCatalogo">
              ← Voltar ao catálogo
            </button>
          </div>

        </div>
      </div>
    </div>
    <Toast id="liveToast" mensagem="Album adicionado com sucesso"/>
  </div>
</template>

<style scoped>
img {
    max-height: 380px; 
    object-fit: cover;
}
</style>