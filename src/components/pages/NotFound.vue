<template>
  <div class="not-found-container">
    <h2>404 - Page Not Found</h2>
    <p>We're sorry, but the page you are looking for does not exist.</p>
    <router-link to="/">Go to Home Page</router-link>
  </div>
</template>

<script>
export default {
  name: 'NotFound',
}
</script>

<style scoped>
.not-found-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 4rem auto;
  max-width: 40rem;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-radius: 8px;
  background-color: #f7f7f7;
  text-align: center;
}

h2 {
  color: #c0392b; /* A distinct error color */
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

p {
  color: #333;
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
}

a {
  text-decoration: none;
  color: #2980b9; /* A distinct link color */
  font-weight: bold;
  padding: 0.5rem 1rem;
  border: 1px solid #2980b9;
  border-radius: 4px;
  transition: all 0.3s ease;
}

a:hover {
  background-color: #2980b9;
  color: white;
}
</style>
