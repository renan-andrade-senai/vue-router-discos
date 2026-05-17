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
            <!-- ✏️ RouterLink adicionado ao vivo durante a aula -->
            <RouterLink to="/" class="nav-link">
              <i class="bi bi-house me-1"></i>Home
            </RouterLink>
          </li>


        </ul>
      </div>
    </div>
  </nav>
</template>