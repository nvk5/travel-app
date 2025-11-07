<script setup lang="ts">
import type { IExperiences } from '@/types/dataBase.ts'

const props = defineProps<{ experience: IExperiences }>()
</script>

<template>
  <div class="card">
    <img
      :src="`/images/${props.experience.image}`"
      :alt="props.experience.name"
    />
    <span class="card__text">{{ props.experience.name }}</span>
  </div>
</template>

<style scoped></style>
