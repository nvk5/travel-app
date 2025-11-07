<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { IExperiences } from '@/types/dataBase.ts'

export default defineComponent({
  props: {
    experience: {
      type: Object as PropType<IExperiences>,
      required: true,
    },
  },
})
</script>

<template>
  <div class="card">
    <img :src="`/images/${experience.image}`" :alt="experience.name" />
    <span class="card__text">{{ experience.name }}</span>
  </div>
</template>

<style scoped></style>
