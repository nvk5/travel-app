<script lang="ts">
import { defineComponent } from 'vue'
import { sourceData } from '@/data.ts'
import { mapActions, mapState } from 'pinia'
import { useAuthStore } from '@/stores/auth.ts'
import type { IDestinations } from '@/types/dataBase.ts'
export default defineComponent({
  data: () => ({
    destinations: sourceData.destinations as IDestinations,
    showMenu: true,
  }),
  methods: {
    ...mapActions(useAuthStore, ['logout']),
  },
  computed: {
    ...mapState(useAuthStore, ['isLoggedIn']),
  },
  watch: {
    $route() {
      this.showMenu = false
    },
  },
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
      <button class="logout-btn" @click="logout" :class="{ show: showMenu }">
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
