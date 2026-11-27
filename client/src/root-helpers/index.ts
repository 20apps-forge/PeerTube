export * from './bytes'
export * from './errors'
export * from './images'
export * from './local-storage-utils'
export * from './logger'
export * from './peertube-web-storage'
export * from './plugins-manager'
export * from './string'
export * from './theme-manager'
export * from './users'
export * from './video'
export * from './web-browser'

export function objectToUrlEncoded (obj: Record<string, any>): string {
  const params = new URLSearchParams()
  for (const key of Object.keys(obj || {})) {
    const val = obj[key]
    if (val !== undefined && val !== null) {
      params.append(key, String(val))
    }
  }
  return params.toString()
}
