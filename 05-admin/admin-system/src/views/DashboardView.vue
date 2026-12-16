<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'
import { DataAnalysis, User, CircleCheck, Calendar } from '@element-plus/icons-vue'
import { useUsersStore } from '../stores/users'

const store = useUsersStore()
const pieRef = ref()
const barRef = ref()
let pieChart = null
let barChart = null

// 统计卡片：依赖 store.list，用户增删改后自动重算
const stats = computed(() => ({
  total: store.list.length,
  active: store.list.filter((u) => u.status === '启用').length,
  admins: store.list.filter((u) => u.role === '管理员' || u.role === '超级管理员').length,
  today: store.list.filter((u) => u.date === new Date().toISOString().slice(0, 10)).length
}))

// 饼图数据：按角色分组计数
const roleData = computed(() => {
  const map = {}
  store.list.forEach((u) => { map[u.role] = (map[u.role] || 0) + 1 })
  return Object.entries(map).map(([name, value]) => ({ name, value }))
})

// 柱状图数据：最近 7 天每天新增人数
const days = ['2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14']
const trendData = computed(() => days.map((d) => store.list.filter((u) => u.date === d).length))

function renderCharts() {
  if (!pieChart || !barChart) return

  pieChart.setOption({
    title: { text: '用户角色分布', left: 'center', textStyle: { fontSize: 14, color: '#606266' } },
    tooltip: { trigger: 'item', formatter: '{b}：{c} 人（{d}%）' },
    legend: { bottom: 0 },
    color: ['#409eff', '#67c23a', '#e6a23c', '#909399', '#f56c6c'],
    series: [{
      type: 'pie',
      radius: ['42%', '66%'],
      center: ['50%', '48%'],
      avoidLabelOverlap: true,
      itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
      label: { show: false },
      emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold' } },
      data: roleData.value
    }]
  }, true)

  barChart.setOption({
    title: { text: '最近 7 天新增用户', left: 'center', textStyle: { fontSize: 14, color: '#606266' } },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 32, right: 20, bottom: 28, top: 54 },
    xAxis: { type: 'category', data: days.map((d) => d.slice(5)) },
    yAxis: { type: 'value', minInterval: 1 },
    series: [{
      type: 'bar',
      barWidth: '45%',
      itemStyle: { borderRadius: [5, 5, 0, 0], color: '#409eff' },
      data: trendData.value
    }]
  }, true)
}

function handleResize() {
  pieChart?.resize()
  barChart?.resize()
}

onMounted(async () => {
  await nextTick()
  pieChart = echarts.init(pieRef.value)
  barChart = echarts.init(barRef.value)
  renderCharts()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  pieChart?.dispose()
  barChart?.dispose()
})

// 用户管理页增删改后，回到看板时图表和统计同步更新
watch(() => store.list, renderCharts, { deep: true })
</script>

<template>
  <div>
    <el-row :gutter="16">
      <el-col :xs="24" :sm="12" :md="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon blue"><el-icon :size="24"><User /></el-icon></div>
          <div><div class="stat-label">用户总数</div><div class="stat-value">{{ stats.total }}</div></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon green"><el-icon :size="24"><CircleCheck /></el-icon></div>
          <div><div class="stat-label">启用账号</div><div class="stat-value">{{ stats.active }}</div></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon orange"><el-icon :size="24"><DataAnalysis /></el-icon></div>
          <div><div class="stat-label">管理员</div><div class="stat-value">{{ stats.admins }}</div></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon purple"><el-icon :size="24"><Calendar /></el-icon></div>
          <div><div class="stat-label">今日新增</div><div class="stat-value">{{ stats.today }}</div></div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="16" class="chart-row">
      <el-col :xs="24" :md="10">
        <el-card shadow="never">
          <div ref="pieRef" class="chart"></div>
        </el-card>
      </el-col>
      <el-col :xs="24" :md="14">
        <el-card shadow="never">
          <div ref="barRef" class="chart"></div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="recent-card">
      <template #header>
        <div class="card-header"><span>最近用户</span><el-tag type="info" size="small">共 {{ store.list.length }} 条</el-tag></div>
      </template>
      <el-table :data="store.list.slice(0, 5)" stripe size="default">
        <el-table-column prop="name" label="姓名" width="110" />
        <el-table-column prop="email" label="邮箱" min-width="200" />
        <el-table-column prop="role" label="角色" width="130" />
        <el-table-column prop="date" label="注册日期" width="130" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.stat-card { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; }
.stat-icon { width: 52px; height: 52px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #fff; flex-shrink: 0; }
.stat-icon.blue { background: linear-gradient(135deg, #409eff, #79bbff); }
.stat-icon.green { background: linear-gradient(135deg, #67c23a, #95d475); }
.stat-icon.orange { background: linear-gradient(135deg, #e6a23c, #f3c98b); }
.stat-icon.purple { background: linear-gradient(135deg, #8e6ce4, #b39ddb); }
.stat-label { font-size: 13px; color: #909399; margin-bottom: 4px; }
.stat-value { font-size: 26px; font-weight: 600; color: #303133; line-height: 1.2; }
.chart-row { margin-bottom: 16px; }
.chart { height: 320px; }
.card-header { display: flex; justify-content: space-between; align-items: center; font-weight: 600; }
</style>
