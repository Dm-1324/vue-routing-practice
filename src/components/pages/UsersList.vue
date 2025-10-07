<template>
  <div>
    <div v-if="changesSaved" class="saved-message">Changes Confirmed! You can now leave.</div>
    <div v-else class="unsaved-message">Unsaved changes detected.</div>

    <button
      @click="confirmInput"
      :disabled="!changesSaved"
      :class="{ 'disabled-nav-button': !changesSaved }"
    >
      Go to Teams Page
    </button>

    <button
      @click="saveChanges"
      :disabled="changesSaved"
      :class="{ 'saved-button': changesSaved, 'unsaved-button': !changesSaved }"
    >
      {{ changesSaved ? 'Changes Confirmed!' : 'Confirm Changes' }}
    </button>

    <ul>
      <user-item
        v-for="user in users"
        :key="user.id"
        :name="user.fullName"
        :role="user.role"
      ></user-item>
    </ul>
  </div>
</template>

<script>
import UserItem from '../users/UserItem.vue'

export default {
  data() {
    return {
      changesSaved: false,
    }
  },
  components: {
    UserItem,
  },
  inject: ['users'],
  methods: {
    confirmInput() {
      this.$router.push('/teams')
    },
    saveChanges() {
      this.changesSaved = true
    },
  },
  beforeRouteLeave(to, from, next) {
    console.log('UsersList CMP beforeRouteLeave')
    console.log(to, from)

    if (this.changesSaved) {
      next()
    } else {
      const userWantsToLeave = confirm('Are you sure ? You have unsaved changes')
      next(userWantsToLeave)
    }
  },
}
</script>

<style scoped>
button.saved-button {
  background-color: #27ae60;
  color: white;
  border-color: #27ae60;
  cursor: default;
}

button.unsaved-button {
  background-color: yellow;
  color: blue;
  border-color: yellow;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

button.disabled-nav-button {
  background-color: #ccc;
  border-color: #ccc;
  color: #666;
}

.saved-message {
  text-align: center;
  color: #27ae66;
  font-weight: bold;
  margin-top: 1rem;
}
.unsaved-message {
  text-align: center;
  color: #e67e22;
  margin-top: 1rem;
}

ul {
  list-style: none;
  margin: 2rem auto;
  max-width: 20rem;
  padding: 0;
}
button {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid;
  border-radius: 8px;
  padding: 1rem;
  margin: 0.8rem auto;
  font-size: 1.3rem;
  font-weight: 700;
  transition: all 0.3s;
}
</style>
