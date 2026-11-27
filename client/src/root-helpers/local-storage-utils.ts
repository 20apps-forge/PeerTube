export function getBoolOrDefault (value: string | null | undefined, defaultValue: boolean): boolean {
  if (value === 'true') return true
  if (value === 'false') return false
  return defaultValue
}

export function getNumberOrDefault (value: string | null | undefined, defaultValue: number): number {
  if (value === null || value === undefined || value === '') return defaultValue
  const parsed = Number(value)
  return Number.isNaN(parsed) ? defaultValue : parsed
}
