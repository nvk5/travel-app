<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.ts'

const authStore = useAuthStore()
const user = ref<string>('')
const password = ref<string>('')
</script>

<template>
  <div class="login">
    <form class="form" @submit.prevent="authStore.login(user)">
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
