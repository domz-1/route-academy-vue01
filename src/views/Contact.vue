<script setup>
import { ref } from 'vue';
import StarWithLine from '../components/StarWithLine.vue';

const labels = ref({
  name: false,
  email: false,
  phone: false,
  message: false
});

const toggleLabel = (field, value) => {
  labels.value[field] = value;
};
</script>

<template>
  <section class="contact d-flex justify-content-center align-items-center overflow-x-hidden">
    <div class="d-flex flex-column">
      <div class="text-center pt-4">
        <h2 class="text-uppercase mb-3 fs-1 fw-bolder">CONTACT US</h2>
        <StarWithLine color="#2c3e50" />
      </div>
      <form class="container mt-5">
        <div class="row g-4">
          <div class=" position-relative">
            <label v-if="labels.name" class="position-absolute" style="top: -20px; color: #1abc9c;">Name</label>
            <input type="text" 
                   class="form-control border-0 shadow-sm border-bottom" 
                   placeholder="Name"
                   style="box-shadow: 0 2px 0 rgba(0,0,0,0.1) !important; outline: none;"
                   @focus="toggleLabel('name', true); $event.target.style.boxShadow = '0 2px 0 #1abc9c !important'"
                   @blur="toggleLabel('name', false); $event.target.style.boxShadow = '0 2px 0 rgba(0,0,0,0.1) !important'">
          </div>
          <div class=" position-relative">
            <label v-if="labels.email" class="position-absolute" style="top: -20px; color: #1abc9c;">Email Address</label>
            <input type="email" 
                   class="form-control border-0 shadow-sm border-bottom" 
                   placeholder="Email Address"
                   style="box-shadow: 0 2px 0 rgba(0,0,0,0.1) !important; outline: none;"
                   @focus="toggleLabel('email', true); $event.target.style.boxShadow = '0 2px 0 #1abc9c !important'"
                   @blur="toggleLabel('email', false); $event.target.style.boxShadow = '0 2px 0 rgba(0,0,0,0.1) !important'">
          </div>
          <div class=" position-relative">
            <label v-if="labels.phone" class="position-absolute" style="top: -20px; color: #1abc9c;">Phone Number</label>
            <input type="tel" 
                   class="form-control border-0 shadow-sm border-bottom" 
                   placeholder="Phone Number"
                   style="box-shadow: 0 2px 0 rgba(0,0,0,0.1) !important; outline: none;"
                   @focus="toggleLabel('phone', true); $event.target.style.boxShadow = '0 2px 0 #1abc9c !important'"
                   @blur="toggleLabel('phone', false); $event.target.style.boxShadow = '0 2px 0 rgba(0,0,0,0.1) !important'">
          </div>
          <div class=" position-relative">
            <label v-if="labels.message" class="position-absolute" style="top: -20px; color: #1abc9c;">Message</label>
            <input type="text" 
                   class="form-control border-0 shadow-sm border-bottom" 
                   placeholder="Message"
                   style="box-shadow: 0 2px 0 rgba(0,0,0,0.1) !important; outline: none;"
                   @focus="toggleLabel('message', true); $event.target.style.boxShadow = '0 2px 0 #1abc9c !important'"
                   @blur="toggleLabel('message', false); $event.target.style.boxShadow = '0 2px 0 rgba(0,0,0,0.1) !important'">
          </div>
        </div>
      </form>
    </div>
  </section>
</template>

<style lang="css" scoped>
.contact {
  color: #2c3e50;
  min-height: calc(100vh - 90px);
}
</style>