<script setup lang="ts">
import { ref, watch } from 'vue'
import { sourceData } from '@/data.ts'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth.ts'
import type { IData } from '@/types/dataBase.ts'
import { useRoute } from 'vue-router'

const route = useRoute()
const authStore = useAuthStore()
const { isLoggedIn } = storeToRefs(authStore)
const showMenu = ref<boolean>(false)
const destinations = ref<IData[]>(sourceData.destinations)

watch(route, () => {
  showMenu.value = false
})
</script>
<template>
  <div id="nav">
    <router-link class="text-logo" to="/" id="logo"
      >Vue School Travel App</router-link
    >
    <router-link to="/">
      <img class="svg-logo" src="/vue.svg" alt="logo" />
    </router-link>

    <div class="menu" v-if="isLoggedIn" :class="{ show: showMenu }">
      <ul class="nav-list">
        <li v-for="destination in destinations" :key="destination.id">
          <router-link
            :to="{
              name: 'destination.show',
              params: { id: destination.id, slug: destination.slug },
            }"
          >
            {{ destination.name }}
          </router-link>
        </li>
        <li>
          <router-link :to="{ name: 'named-views-one' }"
            >NamedViews</router-link
          >
        </li>
      </ul>
      <button
        class="logout-btn"
        @click="authStore.logout()"
        :class="{ show: showMenu }"
      >
        Logout
      </button>
    </div>
    <button
      v-if="isLoggedIn"
      class="mobile-menu-btn"
      @click="showMenu = !showMenu"
    >
      Menu
    </button>
  </div>
</template>

<style scoped></style>
