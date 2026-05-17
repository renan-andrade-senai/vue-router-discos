<template>
  <div
    class="d-flex flex-column align-items-center justify-content-center text-center py-5"
    style="min-height: 80vh;"
  >
    <i class="bi bi-vinyl display-1 text-warning mb-3"></i>
    <h1 class="display-1 fw-bold text-dark">404</h1>
    <h3 class="text-muted mb-3">Esse disco não existe no nosso acervo!</h3>
    <p class="text-muted mb-4">
      A página que você tentou acessar não foi encontrada.<br />
      Verifique o endereço ou volte para a loja.
    </p>

    <div class="d-flex gap-3 flex-wrap justify-content-center">
      <RouterLink to="/" class="btn btn-warning btn-lg fw-bold px-4">
        <i class="bi bi-house me-2"></i>Voltar para Home
      </RouterLink>
    </div>

  </div>
</template>
