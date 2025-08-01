<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import StarWithLine from '../components/StarWithLine.vue';

const posts = ref([]);
const loading = ref(true);
const error = ref(null);

// Fetch posts from JSONPlaceholder API
const fetchPosts = async () => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
    posts.value = response.data.slice(0, 6); // Get first 6 posts
    loading.value = false;
  } catch (err) {
    error.value = 'Error fetching posts';
    loading.value = false;
  }
};

onMounted(() => {
  fetchPosts();
});
</script>

<template>
  <section class="about d-flex justify-content-center align-items-center overflow-x-hidden">
    <div class="d-flex flex-column w-100">
      <div class="text-center pt-4" style="color: white;">
        <h2 class="text-uppercase mb-3 fs-1 fw-bolder">BLOG POSTS</h2>
        <StarWithLine />
        
        <div v-if="loading" class="spinner-border text-light" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>

        <div v-else-if="error" class="alert alert-danger" role="alert">
          {{ error }}
        </div>

        <div v-else class="row px-5">
          <div v-for="post in posts" :key="post.id" class="col-md-4 mb-4">
            <div class="card h-100">
              <div class="card-body">
                <h5 class="card-title text-dark">{{ post.title }}</h5>
                <p class="card-text text-secondary">{{ post.body }}</p>
              </div>
            </div>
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

.card {
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-5px);
}
</style>