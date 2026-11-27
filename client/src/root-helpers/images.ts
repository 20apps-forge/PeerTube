export function findAppropriateImageFileUrl<T extends { width?: number; fileUrl?: string; path?: string }> (
  images: T[],
  minWidth: number
): string | undefined {
  if (!images || images.length === 0) return undefined
  const sorted = [ ...images ].sort((a, b) => (a.width || 0) - (b.width || 0))
  const found = sorted.find(i => (i.width || 0) >= minWidth) || sorted[sorted.length - 1]
  return found?.fileUrl || found?.path
}

export function imageToDataURL (file: File | Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = err => reject(err)
    reader.readAsDataURL(file)
  })
}
