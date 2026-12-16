<script setup>
import { onMounted } from 'vue'
import { useBillStore } from './stores/bill'

const store = useBillStore()

onMounted(() => store.init())
</script>

<template>
  <router-view />
</template>
