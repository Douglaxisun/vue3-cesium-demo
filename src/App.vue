<script setup lang="ts">
import CesiumMap from "./components/CesiumMap.vue"
</script>

<template>
   <CesiumMap/>
</template>

<style scoped>
body, html {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden; /* 防止出现滚动条 */
}
</style>
