// 08:00 到 20:00，每 15 分鐘一格
export const TIME_SLOTS: string[] = (() => {
  const slots: string[] = []
  for (let minutes = 8 * 60; minutes <= 20 * 60; minutes += 15) {
    const hh = String(Math.floor(minutes / 60)).padStart(2, '0')
    const mm = String(minutes % 60).padStart(2, '0')
    slots.push(`${hh}:${mm}`)
  }
  return slots
})()

// 組成後端要的時間格式，例如 2026-12-07T10:00:00+08:00
export function toOffsetDateTime(date: string, time: string): string {
  return `${date}T${time}:00+08:00`
}

// 今天的日期（台北時間），格式 YYYY-MM-DD
export function todayInTaipei(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(new Date())
}