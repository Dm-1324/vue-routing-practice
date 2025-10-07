<template>
  <router-view></router-view>
  <ul>
    <teams-item
      v-for="team in teams"
      :id="team.id"
      :key="team.id"
      :name="team.name"
      :member-count="team.members.length"
    ></teams-item>
  </ul>
  <button @click="confirmInput">Go to Users Page</button>
</template>

<script>
import TeamsItem from '../teams/TeamsItem.vue'

export default {
  components: {
    TeamsItem,
  },
  inject: ['teams'],
  methods: {
    confirmInput() {
      this.$router.push('/users')
    },
  },
}
</script>

<style scoped>
ul {
  list-style: none;
  margin: 2rem auto;
  max-width: 40rem;
  padding: 0;
}
button {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: salmon;
  color: black;
  font-weight: 700;
  border: 2px solid salmon;
  border-radius: 8px;
  padding: 1rem;
  margin: 0.8rem auto;
  font-size: 1.3rem;
}
</style>
