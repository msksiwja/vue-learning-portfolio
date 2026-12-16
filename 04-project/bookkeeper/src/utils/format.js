export function formatMoney(value) {
  const num = Number(value) || 0
  const sign = num < 0 ? '-' : ''
  return `${sign}¥${Math.abs(num).toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export function todayStr() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function last7Days() {
  const result = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const pad = (n) => String(n).padStart(2, '0')
    result.push(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`)
  }
  return result
}

export function shortDate(dateStr) {
  return dateStr ? dateStr.slice(5).replace('-', '/') : ''
}
