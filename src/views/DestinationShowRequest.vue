<script lang="ts">
import { defineComponent } from 'vue'
import type { IData } from '@/types/dataBase.ts'

export default defineComponent({
  data() {
    return {
      destination: null as IData | null,
      loading: false,
      error: null as string | null,
    }
  },
  props: {
    id: { type: Number, required: true },
  },
  methods: {
    async initData(): Promise<void> {
      try {
        this.loading = true
        this.error = null

        const baseUrl = 'https://travel-dummy-api.netlify.app'
        const response = await fetch(`${baseUrl}/${this.$route.params.slug}`)

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`)
        }
        this.destination = (await response.json()) as IData
      } catch (e: unknown) {
        if (e instanceof Error) {
          console.error(e.message)
          this.error = e.message
        } else {
          console.error(e)
          this.error = String(e)
        }
      } finally {
        this.loading = false
      }
    },
  },
  async created() {
    await this.initData()
    /*
     * There's no rerender on clicking links. There's 2 solutions for these
     * issues:
     * 1) watch route.params
     * 2) key attribute on <router-view :key=$route.path></router-view> (component
     * will destroyed and rerendered)
     * */

    // this.$watch(
    //   () => this.$route.params,
    //   () => {
    //     this.error = null
    //     this.loading = false
    //     this.destination = null
    //     this.initData()
    //   },
    // )
  },
})
</script>

<template>
  <section class="destination">
    <template v-if="destination">
      <h1>{{ destination?.name }}</h1>
      <div class="destination-details">
        <img :src="`/images/${destination?.image}`" :alt="destination?.name" />
        <p>{{ destination?.description }}</p>
      </div>
    </template>
    <template v-else>
      <div v-if="loading">Loading...</div>
      <div v-if="error">Error: {{ error }}</div>
    </template>
  </section>
  <section></section>
</template>

<style scoped></style>
