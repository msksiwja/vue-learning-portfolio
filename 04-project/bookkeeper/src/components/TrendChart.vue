<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  data: { type: Array, default: () => [] },
})

const el = ref(null)
let chart = null

function render() {
  if (!chart) return
  chart.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: ['收入', '支出'], top: 0, icon: 'circle', itemWidth: 8, itemHeight: 8 },
    grid: { left: 8, right: 8, bottom: 4, top: 36, containLabel: true },
    xAxis: {
      type: 'category',
      data: props.data.map((d) => d.date.slice(5)),
      axisLine: { lineStyle: { color: '#d3d1c7' } },
      axisLabel: { color: '#888780', fontSize: 11 },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#efeee9' } },
      axisLabel: { color: '#888780', fontSize: 11 },
    },
    series: [
      {
        name: '收入',
        type: 'bar',
        barMaxWidth: 18,
        itemStyle: { color: '#1d9e75', borderRadius: [4, 4, 0, 0] },
        data: props.data.map((d) => d.income),
      },
      {
        name: '支出',
        type: 'bar',
        barMaxWidth: 18,
        itemStyle: { color: '#d85a30', borderRadius: [4, 4, 0, 0] },
        data: props.data.map((d) => d.expense),
      },
    ],
  })
}

function resize() {
  chart?.resize()
}

onMounted(() => {
  chart = echarts.init(el.value)
  render()
  window.addEventListener('resize', resize)
})

onUnmounted(() => {
  window.removeEventListener('resize', resize)
  chart?.dispose()
  chart = null
})

watch(() => props.data, render, { deep: true })
</script>

<template>
  <div ref="el" class="trend-chart"></div>
</template>

<style scoped>
.trend-chart {
  width: 100%;
  height: 300px;
}
</style>
