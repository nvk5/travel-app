<script setup lang="ts">
import { computed } from 'vue'
import { sourceData } from '@/data.ts'
import type { IExperiences, IData } from '@/types/dataBase.ts'

const props = defineProps<{
  id: number
  experienceSlug: string
}>()

const destination = computed<IData | undefined>(() => {
  return sourceData.destinations.find((d) => d.id === props.id)
})
const experience = computed<IExperiences | undefined>(() => {
  return destination.value?.experiences.find(
    (exp) => exp.slug === props.experienceSlug,
  )
})
</script>

<template>
  <section>
    <h1>{{ experience?.name }}</h1>
    <img :src="`/images/${experience?.image}`" :alt="experience?.name" />
    <p>{{ experience?.description }}</p>
  </section>
</template>

<style scoped></style>
