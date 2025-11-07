<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({})
</script>

<template>
  <ul>
    <li>
      <router-link :to="{ name: 'named-views-one' }">View 1</router-link>
    </li>
    <li>
      <router-link :to="{ name: 'named-views-two' }">View 2</router-link>
    </li>
  </ul>
</template>

<style scoped>
ul {
  background: #fff;
  padding: 10px;
  list-style: none;
  margin-right: 20px;
  display: inline-block;
  min-width: 160px;
}
li {
  margin: 10px;
}
</style>
