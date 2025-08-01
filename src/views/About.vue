<script setup>
import { ref } from 'vue';
import StarWithLine from '../components/StarWithLine.vue';

const feature = ref();
</script>
<template>
  <section class="about d-flex justify-content-center align-items-center overflow-x-hidden"
   >
    <div class="d-flex flex-column">
      <div class="text-center pt-4" style="color: white;">
        <h2 class="text-uppercase mb-3 fs-1 fw-bolder">ABOUT COMPONENT</h2>
        <StarWithLine />
        <div class="row px-5">
          <div class="col-md-6 mb-3">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque quisquam, quas dolore facere deserunt
              maiores expedita! Quo, minus? Quo, dolorem?</p>
          </div>
          <div class="col-md-6 mb-3">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque quisquam, quas dolore facere deserunt
              maiores expedita! Quo, minus? Quo, dolorem?</p>
          </div>
        </div>
      </div>
    </div>
  </section>

</template>


<style lang="css" scoped>
.about {
  background-color: #1abc9c;
  min-height: calc(100vh - 90px);
}
</style>