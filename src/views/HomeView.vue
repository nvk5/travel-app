<script setup lang="ts">
import { sourceData } from '@/data.ts'
import { ref } from 'vue'
import type { IData } from '@/types/dataBase.ts'

const destinations = ref<IData[]>(sourceData.destinations)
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
