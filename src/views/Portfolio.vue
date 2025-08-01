<template>
  <section class="portfolio">
    <div class="text-center pt-4">
      <h2 class="text-uppercase mb-3 fs-1 fw-bolder">PORTFOLIO COMPONENT</h2>
      <StarWithLine color="#2c3e50" />
    </div>

    <div class="container">
      <div class="row g-4">
        <div v-for="(item, index) in portfolioItems" :key="index" class="col-lg-4 col-md-6 col-sm-12">
          <div class="portfolio-item position-relative" @click="openDialog(item)">
            <img :src="item.image" class="w-100 rounded-3" alt="portfolio item">
            <div class="overlay d-flex justify-content-center align-items-center">
              <p class="text-white plus">+</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Dialog -->
    <dialog ref="dialogRef" class="portfolio-dialog" @click="closeDialog">
      <img v-if="selectedItem" :src="selectedItem.image" class="w-100" alt="portfolio item">
    </dialog>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import StarWithLine from '../components/StarWithLine.vue';

const dialogRef = ref(null);
const selectedItem = ref(null);

const portfolioItems = ref([
  ...Array(3).fill({ image: 'https://routeegy.github.io/startFramework/assets/images/poert1.png' }),
  ...Array(3).fill({ image: 'https://routeegy.github.io/startFramework/assets/images/port2.png' }),
  ...Array(3).fill({ image: 'https://routeegy.github.io/startFramework/assets/images/port3.png' })
]);

const openDialog = (item) => {
  selectedItem.value = item;
  dialogRef.value.showModal();
};

const closeDialog = (e) => {
  if (e.target === dialogRef.value) {
    dialogRef.value.close();
  }
};
</script>

<style lang="css" scoped>
.portfolio {
  color: #2c3e50;
  min-height: calc(100vh - 90px);
  margin-bottom: 50px;
}

.portfolio-item {
  cursor: pointer;
  /* overflow: hidden; */
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #1abc9ce6;
  opacity: 0;
  transition: all 0.3s;
}

.portfolio-item:hover .overlay {
  opacity: 1;
}
.plus{
  font-size: 90px;
}
.portfolio-dialog {
  padding: 0;
  max-width: 90%;
  max-height: 90vh;
  border: none;
  border-radius: 8px;
  background: transparent;
}

.portfolio-dialog::backdrop {
  background-color: rgba(88, 155, 255, 0.307);
}

@media (max-width: 576px) {
  .portfolio-dialog {
    max-width: 95%;
  }
}
</style>
