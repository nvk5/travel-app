<script lang="ts">
import { defineComponent } from 'vue'
import { sourceData } from '@/data.ts'
import type { IExperiences, IData } from '@/types/dataBase.ts'

export default defineComponent({
  props: {
    id: { type: Number, required: true },
    experienceSlug: { type: String, required: true },
  },
  computed: {
    destination(): IData | undefined {
      return sourceData.destinations.find((d) => d.id === this.id)
    },
    experience(): IExperiences | undefined {
      return this.destination?.experiences.find(
        (exp) => exp.slug === this.experienceSlug,
      )
    },
  },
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
