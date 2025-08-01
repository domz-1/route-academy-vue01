<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isNavCollapsed = ref(true)

const toggleNav = () => {
  isNavCollapsed.value = !isNavCollapsed.value
}
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark w-100" style="background-color: #2c3e50;">
    <div class="container">
      <RouterLink class="navbar-brand text-white fs-2 rounded" to="/">FrameWork Start</RouterLink>
      
      <button 
        class="navbar-toggler" 
        type="button" 
        @click="toggleNav"
        aria-controls="navbarNav" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div 
        class="collapse navbar-collapse" 
        :class="{ 'show': !isNavCollapsed }" 
        id="navbarNav"
      >
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <RouterLink class="nav-link text-white rounded px-3 text-uppercase" :class="{ 'active-link': route.path === '/about' }" to="/about">About</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link text-white rounded px-3 text-uppercase" :class="{ 'active-link': route.path === '/portfolio' }" to="/portfolio">Portfolio</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link text-white rounded px-3 text-uppercase" :class="{ 'active-link': route.path === '/contact' }" to="/contact">Contact</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link text-white rounded px-3 text-uppercase" :class="{ 'active-link': route.path === '/apis' }" to="/apis">Apis</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  padding: 1rem;
}

.navbar-nav {
  align-items: center;
}

.active-link {
  background-color: #1abc9c;
  border-radius: 0.25rem;
}

.nav-link {
  margin: 0 0.25rem;
  transition: background-color 0.3s ease;
}

.nav-link:hover {
  background-color: #1abc9c;
  border-radius: 0.25rem;
}

@media (max-width: 991.98px) {
  .navbar-nav {
    padding-top: 1rem;
  }
}
</style>
