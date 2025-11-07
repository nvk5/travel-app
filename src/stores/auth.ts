import { defineStore } from 'pinia'
import router from '@/router'
import { computed, ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const username = ref<string>(localStorage.getItem('username') ?? '')

  function login(name: string) {
    username.value = name
    localStorage.setItem('username', name)
    router.push({ name: 'home' })
  }
  function logout() {
    username.value = ''
    localStorage.removeItem('username')
    router.push({ name: 'login' })
  }
  const isLoggedIn = computed<boolean>(() => !!username.value)

  return { logout, login, isLoggedIn }
})
