import { defineStore } from 'pinia'
import router from '@/router'

interface AuthData {
  username: string
  password: string
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthData => ({
    username: localStorage.getItem('username') ?? '',
    password: '',
  }),
  actions: {
    login(name: string) {
      this.username = name
      localStorage.setItem('username', name)
      router.push({ name: 'home' })
    },
    logout() {
      this.username = ''
      localStorage.removeItem('username')
      router.push({ name: 'login' })
    },
  },
  getters: {
    isLoggedIn: (state) => !!state.username,
  },
})
