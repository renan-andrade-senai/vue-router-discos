<template>
  <div class="d-flex align-items-center justify-content-center py-5" style="min-height: 80vh; background: #f8f9fa;">
    <div class="card shadow-lg border-0 p-4" style="width: 100%; max-width: 420px;">

      <div class="text-center mb-4">
        <i class="bi bi-vinyl display-4 text-warning"></i>
        <h2 class="fw-bold mt-2">Entrar na conta</h2>
        <p class="text-muted small">Acesse para gerenciar seus pedidos</p>
      </div>

      <form @submit.prevent="fazerLogin">
        <div class="mb-3">
          <label class="form-label fw-semibold">E-mail</label>
          <div class="input-group">
            <span class="input-group-text">
              <i class="bi bi-envelope"></i>
            </span>
            <input v-model="usuario.email" type="email" class="form-control" placeholder="seu@email.com" required/>
          </div>
        </div>

        <div class="mb-4">
          <label class="form-label fw-semibold">Senha</label>
          <div class="input-group">
            <span class="input-group-text">
              <i class="bi bi-lock"></i>
            </span>
            <input v-model="usuario.senha" type="password" class="form-control" required/>
          </div>
        </div>

        <button type="submit" class="btn btn-warning w-100 btn-lg fw-bold" :disabled="carregando">
          <span v-if="carregando">
            <span class="spinner-border spinner-border-sm me-2"></span>
            Entrando...
          </span>
          <span v-else>
            <i class="bi bi-box-arrow-in-right me-2"></i>Entrar
          </span>
        </button>
      </form>

      <!-- Alerta de sucesso para demonstrar navegação programática -->
      <div v-if="sucesso" class="alert alert-success mt-3 text-center" role="alert">
        <i class="bi bi-check-circle me-2"></i>
        Login realizado! Redirecionando...
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type Usuario from '@/interfaces/Usuario'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from '@/stores/store'

const router = useRouter()

const usuario = ref({} as Usuario)
const carregando = ref(false)
const sucesso = ref(false)

const store = useStore()

async function fazerLogin() {
  carregando.value = true

  store.login(usuario.value)

  sucesso.value = true
  carregando.value = false

  setTimeout(() => {
    router.push('/')
  }, 1500)
}
</script>