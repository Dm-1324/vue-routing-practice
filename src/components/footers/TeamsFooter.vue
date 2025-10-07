<template>
  <footer class="app-footer team-footer">
    <div class="footer-content">
      <p class="copyright">
        &copy; {{ new Date().getFullYear() }} Team Directory. All rights reserved.
      </p>
      <p class="status-info">Team Management Module Active | Data Version 2.1</p>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'TeamsFooter',
}
</script>

<style scoped>
.app-footer {
  /* Full width band */
  width: 100%;
  padding: 1.5rem 0;
  text-align: center;
}

.team-footer {
  /* Corporate blue background */
  background-color: #34495e;
  color: #ecf0f1; /* Light text */
}

.footer-content {
  /* Constrain content width slightly for readability */
  max-width: 1200px;
  margin: 0 auto;
}

.copyright {
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  font-weight: 300;
}

.status-info {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 500;
  /* Light blue accent for status info */
  color: #7f8c8d;
}
</style>
