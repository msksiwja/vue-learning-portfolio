import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getBills } from '../utils/request'
import { last7Days } from '../utils/format'

const STORAGE_KEY = 'bookkeeper-bills'

export const EXPENSE_CATEGORIES = ['餐饮', '交通', '购物', '居住', '娱乐', '其他']
export const INCOME_CATEGORIES = ['工资', '兼职', '理财', '其他']

export const useBillStore = defineStore('bill', () => {
  const bills = ref([])
  const loading = ref(false)
  const error = ref('')
  const initialized = ref(false)

  const COLORS = ['#d85a30', '#378add', '#7f77dd', '#1d9e75', '#ba7517', '#d4537e']

  const totalIncome = computed(() =>
    bills.value.filter((b) => b.type === 'income').reduce((sum, b) => sum + Number(b.amount), 0)
  )

  const totalExpense = computed(() =>
    bills.value.filter((b) => b.type === 'expense').reduce((sum, b) => sum + Number(b.amount), 0)
  )

  const balance = computed(() => totalIncome.value - totalExpense.value)

  const expenseByCategory = computed(() => {
    const map = new Map()
    bills.value
      .filter((b) => b.type === 'expense')
      .forEach((b) => map.set(b.category, (map.get(b.category) || 0) + Number(b.amount)))

    return Array.from(map, ([name, value], index) => ({
      name,
      value,
      itemStyle: { color: COLORS[index % COLORS.length] },
    })).sort((a, b) => b.value - a.value)
  })

  const trend = computed(() => {
    const days = last7Days()
    return days.map((date) => {
      const dayBills = bills.value.filter((b) => b.date === date)
      return {
        date,
        income: dayBills.filter((b) => b.type === 'income').reduce((s, b) => s + Number(b.amount), 0),
        expense: dayBills.filter((b) => b.type === 'expense').reduce((s, b) => s + Number(b.amount), 0),
      }
    })
  })

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bills.value))
    } catch (err) {
      error.value = '本地存储失败，数据仅在当前页面有效'
    }
  }

  async function init() {
    if (initialized.value) return
    loading.value = true
    error.value = ''

    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        bills.value = Array.isArray(data) ? data : []
      } else {
        const data = await getBills()
        bills.value = Array.isArray(data) ? data : []
        persist()
      }
      initialized.value = true
    } catch (err) {
      error.value = err.message || '加载失败'
      bills.value = []
    } finally {
      loading.value = false
    }
  }

  function addBill(bill) {
    bills.value.unshift({ ...bill, id: Date.now() })
    persist()
  }

  function updateBill(bill) {
    const index = bills.value.findIndex((b) => b.id === bill.id)
    if (index !== -1) bills.value.splice(index, 1, { ...bill })
    persist()
  }

  function removeBill(id) {
    bills.value = bills.value.filter((b) => b.id !== id)
    persist()
  }

  return {
    bills,
    loading,
    error,
    initialized,
    totalIncome,
    totalExpense,
    balance,
    expenseByCategory,
    trend,
    init,
    addBill,
    updateBill,
    removeBill,
  }
})
