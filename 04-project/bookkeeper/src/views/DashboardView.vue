<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useBillStore } from '../stores/bill'
import { formatMoney } from '../utils/format'
import CategoryPieChart from '../components/CategoryPieChart.vue'
import TrendChart from '../components/TrendChart.vue'

const store = useBillStore()
const {
  bills,
  totalIncome,
  totalExpense,
  balance,
  expenseByCategory,
  trend,
  loading,
  error,
} = storeToRefs(store)

const recentBills = computed(() =>
  [...bills.value].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
)
</script>

<template>
  <div class="dashboard" v-loading="loading">
    <div class="head">
      <div>
        <h1>统计看板</h1>
        <p>收支概览与近期账单</p>
      </div>
    </div>

    <el-alert v-if="error" :title="error" type="error" show-icon class="mb" />

    <div class="stats">
      <el-card class="stat-card income">
        <div class="stat-label">总收入</div>
        <div class="stat-value">{{ formatMoney(totalIncome) }}</div>
      </el-card>
      <el-card class="stat-card expense">
        <div class="stat-label">总支出</div>
        <div class="stat-value">{{ formatMoney(totalExpense) }}</div>
      </el-card>
      <el-card class="stat-card balance">
        <div class="stat-label">结余</div>
        <div class="stat-value">{{ formatMoney(balance) }}</div>
      </el-card>
    </div>

    <div class="charts">
      <el-card class="chart-card">
        <template #header>支出分类占比</template>
        <CategoryPieChart :data="expenseByCategory" />
      </el-card>
      <el-card class="chart-card">
        <template #header>近 7 天收支趋势</template>
        <TrendChart :data="trend" />
      </el-card>
    </div>

    <el-card class="recent">
      <template #header>最近 5 笔</template>
      <el-table :data="recentBills" size="small" style="width: 100%">
        <el-table-column prop="date" label="日期" width="110" />
        <el-table-column prop="category" label="分类" width="100" />
        <el-table-column prop="note" label="备注" />
        <el-table-column label="金额" width="130" align="right">
          <template #default="{ row }">
            <span :class="row.type === 'income' ? 'income-text' : 'expense-text'">
              {{ row.type === 'income' ? '+' : '-' }}{{ formatMoney(row.amount) }}
            </span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}

.head {
  margin-bottom: 20px;
}

.head h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 500;
  color: #26215c;
}

.head p {
  margin: 4px 0 0;
  color: #888780;
  font-size: 13px;
}

.mb {
  margin-bottom: 16px;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.stat-card {
  border-radius: 12px;
}

.stat-label {
  color: #888780;
  font-size: 13px;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 24px;
  font-weight: 500;
}

.income .stat-value,
.income-text {
  color: #0f6e56;
}

.expense .stat-value,
.expense-text {
  color: #993c1d;
}

.balance .stat-value {
  color: #3c3489;
}

.charts {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 16px;
  margin-bottom: 16px;
}

.chart-card {
  border-radius: 12px;
}

.recent {
  border-radius: 12px;
}

@media (max-width: 900px) {
  .stats,
  .charts {
    grid-template-columns: 1fr;
  }
}
</style>
