<script setup>
import { ref } from 'vue';
import StarWithLine from '../components/StarWithLine.vue';

const feature = ref();
</script>
<template>
    <section class="home d-flex justify-content-center align-items-center" >
        <div class="d-flex flex-column">
            <img src="https://routeegy.github.io/startFramework/assets/images/avataaars.svg" alt="" srcset=""
                style="width: 360px;">
            <div class="text-center pt-4" style="color: white;">
                <h2 class="text-uppercase mb-3 fs-1 fw-bolder">start Framework</h2>
                <StarWithLine />
                <p>Graphic Artist - Web Designer - Illustrator</p>
            </div>
        </div>
    </section>
    
</template>


<style lang="css" scoped>
.home {
    background-color: #1abc9c;
  min-height: calc(100vh - 90px);
}


</style>