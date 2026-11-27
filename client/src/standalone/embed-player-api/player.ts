export class PeerTubePlayer {
  private iframe: HTMLIFrameElement | null = null
  private readyCallbacks: Array<() => void> = []
  private eventCallbacks: Record<string, Array<(data: any) => void>> = {}
  public ready: Promise<void> = Promise.resolve()

  constructor (iframe?: HTMLIFrameElement | any) {
    if (iframe instanceof HTMLIFrameElement) {
      this.iframe = iframe
    }
  }

  on (event: string, cb: (data: any) => void) {
    if (!this.eventCallbacks[event]) this.eventCallbacks[event] = []
    this.eventCallbacks[event].push(cb)
  }

  off (event: string, cb?: (data: any) => void) {
    if (!cb) {
      delete this.eventCallbacks[event]
      return
    }
    this.eventCallbacks[event] = (this.eventCallbacks[event] || []).filter(f => f !== cb)
  }

  addEventListener (event: string, cb: (data: any) => void) {
    this.on(event, cb)
  }

  removeEventListener (event: string, cb: (data: any) => void) {
    this.off(event, cb)
  }

  play () { return Promise.resolve() }
  pause () { return Promise.resolve() }
  seek (_time: number) { return Promise.resolve() }
  setVolume (_vol: number) { return Promise.resolve() }
  getCurrentPosition () { return Promise.resolve(0) }
  getCurrentTime () { return Promise.resolve(0) }
  setCaptions (_captions: any) { return Promise.resolve() }
  async getImageDataUrl (): Promise<string> {
    if (!this.iframe) return ''
    try {
      const canvas = document.createElement('canvas')
      canvas.width = 640
      canvas.height = 360
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.fillStyle = '#1f1f1f'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      return canvas.toDataURL('image/jpeg')
    } catch {
      return ''
    }
  }
  destroy () {
    this.readyCallbacks = []
    this.eventCallbacks = {}
  }
}
