import videojsModule from 'video.js'
import { Subject } from 'rxjs'

export const videojs = videojsModule
export type VideojsPlayer = any
export type HLSOptions = Record<string, any>

export interface PeerTubePlayerConstructorOptions {
  playerElement?: () => HTMLElement | undefined
  onPlayerElement?: (el: HTMLElement) => void
  controls?: boolean
  controlBar?: boolean
  muted?: boolean
  loop?: boolean
  autoplay?: boolean
  playbackRate?: number
  [key: string]: any
}

export interface PeerTubePlayerLoadOptions {
  video?: any
  videoFileToken?: string | (() => string)
  videoPassword?: string | (() => string)
  startTime?: number | string
  stopTime?: number | string
  autoplay?: boolean
  muted?: boolean
  subtitle?: string
  requiresAuth?: boolean
  [key: string]: any
}

export class PeerTubePlayer {
  private player: any = null
  private el: HTMLVideoElement | null = null
  public loaded$ = new Subject<void>()

  constructor (private options: PeerTubePlayerConstructorOptions = {}) {}

  async load (loadOptions: PeerTubePlayerLoadOptions): Promise<void> {
    const el = this.options.playerElement?.() as HTMLVideoElement | undefined
    if (!el) return
    this.el = el

    const video = loadOptions.video
    const files = [
      ...(video?.files || []),
      ...((video?.streamingPlaylists?.[0]?.files) || [])
    ]
    const bestFile = files[0]
    const src = bestFile?.fileUrl || bestFile?.fileDownloadUrl || ''

    el.controls = this.options.controls !== false
    if (this.options.muted || loadOptions.muted) el.muted = true
    if (this.options.loop) el.loop = true
    if (video?.previewPath || video?.thumbnailPath) {
      el.poster = video.previewPath || video.thumbnailPath
    }
    if (src) {
      el.src = src
    }

    if (loadOptions.startTime && Number(loadOptions.startTime) > 0) {
      el.currentTime = Number(loadOptions.startTime)
    }

    this.player = {
      currentTime: (t?: number) => {
        if (t !== undefined) el.currentTime = t
        return el.currentTime || 0
      },
      duration: () => el.duration || video?.duration || 0,
      play: () => el.play().catch(() => {}),
      pause: () => el.pause(),
      paused: () => el.paused,
      muted: (m?: boolean) => {
        if (m !== undefined) el.muted = m
        return el.muted
      },
      volume: (v?: number) => {
        if (v !== undefined) el.volume = v
        return el.volume
      },
      playbackRate: (r?: number) => {
        if (r !== undefined) el.playbackRate = r
        return el.playbackRate
      },
      on: (ev: string, fn: (...args: any[]) => void) => el.addEventListener(ev, fn),
      off: (ev: string, fn: (...args: any[]) => void) => el.removeEventListener(ev, fn),
      one: (ev: string, fn: (...args: any[]) => void) => el.addEventListener(ev, fn, { once: true }),
      dispose: () => {
        el.pause()
        el.removeAttribute('src')
      },
      theaterEnabled: () => false,
      isAutoplayEnabled: () => !!loadOptions.autoplay
    }

    this.loaded$.next()
  }

  getPlayer () {
    return this.player
  }

  unload () {
    if (this.el) {
      this.el.pause()
      this.el.removeAttribute('src')
      this.el.load()
    }
  }

  enable () {
    if (this.el) this.el.controls = this.options.controls !== false
  }

  disable () {
    if (this.el) this.el.controls = false
  }

  setPoster (thumbnails: any) {
    if (!this.el) return
    const url = Array.isArray(thumbnails) ? thumbnails[0]?.url || thumbnails[0]?.fileUrl : thumbnails?.url
    if (url) this.el.poster = url
  }

  destroy () {
    this.player?.dispose()
    this.player = null
  }

  play () {
    return this.player?.play()
  }

  pause () {
    return this.player?.pause()
  }

  seek (seconds: number) {
    this.player?.currentTime(seconds)
  }

  getCurrentTime (): number {
    return this.el?.currentTime || 0
  }

  setCurrentTime (seconds: number) {
    if (this.el) this.el.currentTime = seconds
  }

  setTheater (_enabled: boolean) {}
  updateStoryboard (_storyboards: any[]) {}
  updateChapters (_chapters: any[]) {}
  updateCaptions (_captions: any[]) {}
}

export function cleanupVideoWatch () {}

export function getStoredTheater (): boolean {
  try {
    return localStorage.getItem('peertube-theater') === 'true'
  } catch {
    return false
  }
}

export function getStoredVideoWatchHistory (videoUUID?: string): { duration?: number } | undefined {
  try {
    const map = JSON.parse(localStorage.getItem('peertube-watch-history') || '{}')
    if (videoUUID) return map[videoUUID] ? { duration: Number(map[videoUUID]) } : undefined
    return map
  } catch {
    return undefined
  }
}
