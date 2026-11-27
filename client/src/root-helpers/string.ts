export function capitalizeFirstLetter (str: string): string {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function splitAndGetNotEmpty (str: string, sep = ','): string[] {
  if (!str) return []
  return str.split(sep).map(s => s.trim()).filter(Boolean)
}
