<template>
  <footer class="app-footer user-footer">
    <div class="footer-content">
      <p class="copyright">User Directory Interface | Last updated: {{ getCurrentDate() }}</p>
      <p class="status-info">
        Data powered by Global Identity Services. Need assistance? Contact Support.
      </p>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'UsersFooter',
  methods: {
    getCurrentDate() {
      // Helper function for aesthetic touch
      const options = { year: 'numeric', month: 'short', day: 'numeric' }
      return new Date().toLocaleDateString(undefined, options)
    },
  },
}
</script>

<style scoped>
.app-footer {
  /* Full width band */
  width: 100%;
  padding: 1.5rem 0;
  text-align: center;
}

.user-footer {
  /* Light gray background for a clean, subtle look */
  background-color: #555;
  color: #f4f4f4; /* Darker text for contrast on light background */
  border-top: 1px solid #e0e0e0;
}

.footer-content {
  /* Constrain content width slightly for readability */
  max-width: 1200px;
  margin: 0 auto;
}

.copyright {
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  font-weight: 400;
}

.status-info {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 300;
  color: #f6f6f6;
}
</style>
