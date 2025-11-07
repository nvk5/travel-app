<script lang="ts">
import { defineComponent } from 'vue'
import TheNavigation from '@/components/TheNavigation.vue'
export default defineComponent({
  components: { TheNavigation },
})
</script>

<template>
  <TheNavigation />
  <div class="container">
    <!-- Named views (views with sidebar)   -->
    <router-view
      class="view left-sidebar"
      name="LeftSidebar"
      v-slot="{ Component }"
    >
      <transition name="fade" mode="out-in">
        <component :is="Component" :key="$route.path"></component>
      </transition>
    </router-view>

    <!-- Main views   -->
    <router-view class="main-view" v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" :key="$route.path"></component>
      </transition>
    </router-view>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
.container {
  display: flex;
}
.left-sidebar {
  width: 20%;
}
.main-view {
  width: 100%;
}
</style>
