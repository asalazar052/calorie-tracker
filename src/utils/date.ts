export const toDateKey = (date: Date): string => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const fromDateKey = (dateKey: string): Date => {
  const [year, month, day] = dateKey.split('-').map((value) => Number(value))
  return new Date(year, month - 1, day)
}

export const getTodayKey = (): string => toDateKey(new Date())

export const formatDateLabel = (dateKey: string): string => {
  const date = fromDateKey(dateKey)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export const formatLongDate = (dateKey: string): string => {
  const date = fromDateKey(dateKey)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export const formatTimeLabel = (isoTimestamp: string): string => {
  const date = new Date(isoTimestamp)
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}
