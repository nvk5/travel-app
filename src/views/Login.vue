<script lang="ts">
import { defineComponent } from 'vue'
import { mapActions, mapWritableState } from 'pinia'
import { useAuthStore } from '@/stores/auth.ts'

export default defineComponent({
  data: () => ({
    user: '',
    password: '',
  }),
  methods: {
    ...mapActions(useAuthStore, ['login']),
  },
})
</script>

<template>
  <div class="login">
    <form class="form" @submit.prevent="login(user)">
      <h1>Login</h1>
      <label for="username">Username</label>
      <input v-model="user" name="username" class="input" required />
      <label for="password">Password</label>
      <input v-model="password" name="password" class="input" required />
      <button class="btn">Login</button>
    </form>
  </div>
</template>

<style scoped></style>
