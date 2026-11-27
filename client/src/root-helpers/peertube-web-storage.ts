class SafeWebStorage implements Storage {
  constructor (private storage: Storage | null) {}

  get length (): number {
    try {
      return this.storage?.length ?? 0
    } catch {
      return 0
    }
  }

  key (index: number): string | null {
    try {
      return this.storage?.key(index) ?? null
    } catch {
      return null
    }
  }

  getItem (key: string): string | null {
    try {
      return this.storage?.getItem(key) ?? null
    } catch {
      return null
    }
  }

  setItem (key: string, value: string): void {
    try {
      this.storage?.setItem(key, value)
    } catch {}
  }

  removeItem (key: string): void {
    try {
      this.storage?.removeItem(key)
    } catch {}
  }

  clear (): void {
    try {
      this.storage?.clear()
    } catch {}
  }
}

export const peertubeLocalStorage = new SafeWebStorage(typeof window !== 'undefined' ? window.localStorage : null)
export const peertubeSessionStorage = new SafeWebStorage(typeof window !== 'undefined' ? window.sessionStorage : null)
