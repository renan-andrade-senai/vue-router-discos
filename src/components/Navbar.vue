<script setup lang="ts">
import { useStore } from '@/stores/store';

const store = useStore()
</script>

<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
    <div class="container">

      <RouterLink class="navbar-brand fw-bold fs-4" to="/">
        <i class="bi bi-vinyl me-2 text-warning"></i>
        Loja de Discos
      </RouterLink>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav gap-2">

          <li class="nav-item">
            <RouterLink to="/" class="nav-link">
              <i class="bi bi-house me-1"></i>Home
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink to="/carrinho" class="nav-link">
              <i class="bi bi-cart me-1"></i>Carrinho
            </RouterLink>
          </li>

          <li class="nav-item">
            <RouterLink to="/login" class="nav-link">
              <i class="bi bi-person-circle me-1"></i>Login
            </RouterLink>
          </li>

        </ul>
      </div>
      <div class="text-white" v-show="store.getUsuario">
        <i class="bi bi-person-circle"></i>
        {{ store.getUsuario?.email }}
      </div>
    </div>
  </nav>
</template>