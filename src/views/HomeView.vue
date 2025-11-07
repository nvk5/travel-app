<script lang="ts">
import { sourceData } from '@/data.ts'
import { defineComponent } from 'vue'
import type { IDestinations } from '@/types/dataBase.ts'
export default defineComponent({
  data: (): IDestinations => ({
    destinations: sourceData.destinations,
  }),
})
</script>

<template>
  <div class="home">
    <h1>All destinations</h1>
    <div class="destinations">
      <router-link
        v-for="destination in destinations"
        :key="destination.id"
        :to="{
          name: 'destination.show',
          params: { id: destination.id, slug: destination.slug },
        }"
      >
        <h2>{{ destination.name }}</h2>
        <img :src="`/images/${destination.image}`" :alt="destination.name" />
      </router-link>
    </div>
  </div>
</template>
