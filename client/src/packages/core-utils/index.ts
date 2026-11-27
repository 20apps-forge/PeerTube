import { UserRight, UserRightType, UserRole, UserRoleType, VideoPrivacy, VideoState, VideoStateType } from '@peertube/peertube-models'

export const AVAILABLE_LOCALES = [
  'en-US', 'fr-FR', 'de-DE', 'es-ES', 'it-IT', 'ja-JP', 'ko-KR', 'nl-NL',
  'pl-PL', 'pt-BR', 'pt-PT', 'ru-RU', 'sv-SE', 'tr-TR', 'uk-UA', 'zh-Hans-CN', 'zh-Hant-TW'
]

export const I18N_LOCALES: Record<string, string> = {
  'en-US': 'English',
  'fr-FR': 'Français',
  'de-DE': 'Deutsch',
  'es-ES': 'Español',
  'it-IT': 'Italiano',
  'ja-JP': '日本語',
  'pt-BR': 'Português (Brasil)'
}

export const USER_ROLE_LABELS: Record<UserRoleType, string> = {
  [UserRole.ADMINISTRATOR]: 'Administrator',
  [UserRole.MODERATOR]: 'Moderator',
  [UserRole.USER]: 'User'
}

export const TEXT_RULES = [ 'newline', 'autolink', 'linkify' ]
export const TEXT_WITH_HTML_RULES = [ 'newline', 'autolink', 'linkify', 'html_inline', 'html_block' ]
export const ENHANCED_RULES = [ 'newline', 'autolink', 'linkify', 'emphasis', 'strikethrough', 'list', 'blockquote', 'code', 'fence', 'heading', 'hr', 'link', 'image' ]
export const ENHANCED_WITH_HTML_RULES = [ ...ENHANCED_RULES, 'html_inline', 'html_block' ]
export const COMPLETE_RULES = [ ...ENHANCED_WITH_HTML_RULES, 'table' ]

export function getShortLocale (locale: string): string {
  if (!locale) return 'en'
  return locale.split('-')[0].split('_')[0]
}

export function getCompleteLocale (locale: string): string {
  if (!locale || locale === 'en') return 'en-US'
  return locale
}

export function isDefaultLocale (locale: string): boolean {
  return !locale || locale === 'en' || locale === 'en-US'
}

export function is18nPath (path: string): boolean {
  const stripped = path.replace(/^\/+/, '')
  return AVAILABLE_LOCALES.includes(stripped)
}

export function peertubeTranslate (value: string, translations?: Record<string, string>): string {
  if (!value) return ''
  return translations?.[value] || value
}

export function arrayify<T> (val: T | T[]): T[] {
  if (val === undefined || val === null) return []
  return Array.isArray(val) ? val : [ val ]
}

export function exists (val: any): boolean {
  return val !== undefined && val !== null
}

export function objectKeysTyped<T extends object> (obj: T): (keyof T & string)[] {
  return Object.keys(obj || {}) as (keyof T & string)[]
}

export function getKeys (obj: object, keys?: string[]): string[] {
  const all = Object.keys(obj || {})
  return keys ? all.filter(k => keys.includes(k)) : all
}

export function pick<T extends object, K extends keyof T> (obj: T, keys: K[]): Pick<T, K> {
  const res = {} as Pick<T, K>
  for (const k of keys) {
    if (k in obj) res[k] = obj[k]
  }
  return res
}

export function omit<T extends object, K extends keyof T> (obj: T, keys: K[]): Omit<T, K> {
  const res = { ...obj } as any
  for (const k of keys) delete res[k]
  return res
}

export function shallowCopy<T> (obj: T): T {
  if (Array.isArray(obj)) return [ ...obj ] as any
  if (obj && typeof obj === 'object') return { ...obj }
  return obj
}

export function simpleObjectsDeepEqual (a: any, b: any): boolean {
  return JSON.stringify(a) === JSON.stringify(b)
}

export function sortBy<T> (arr: T[], key: keyof T | ((item: T) => any)): T[] {
  const getter = typeof key === 'function' ? key : (item: T) => item[key]
  return [ ...(arr || []) ].sort((a, b) => {
    const va = getter(a)
    const vb = getter(b)
    if (va < vb) return -1
    if (va > vb) return 1
    return 0
  })
}

export function maxBy<T> (arr: T[], keyOrGetter: keyof T | string | ((item: T) => number)): T | undefined {
  if (!arr || arr.length === 0) return undefined
  const getter = typeof keyOrGetter === 'function'
    ? keyOrGetter
    : (item: any) => Number(item?.[keyOrGetter] ?? 0)
  return arr.reduce((best, cur) => (getter(cur) > getter(best) ? cur : best), arr[0])
}

export function compareSemVer (a: string, b: string): number {
  const pa = (a || '0.0.0').split('.').map(Number)
  const pb = (b || '0.0.0').split('.').map(Number)
  for (let i = 0; i < 3; i++) {
    const na = pa[i] || 0
    const nb = pb[i] || 0
    if (na > nb) return 1
    if (na < nb) return -1
  }
  return 0
}

export function secondsToTime (input: number | { seconds: number; format?: string; symbol?: string }): string {
  const rawSeconds = typeof input === 'object' ? input?.seconds : input
  const s = Math.max(0, Math.floor(rawSeconds || 0))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`
}

export function timeToInt (time: string | number): number {
  if (typeof time === 'number') return Math.floor(time)
  if (!time) return 0
  if (/^\d+$/.test(time.trim())) return parseInt(time.trim(), 10)
  const parts = time.split(':').map(p => parseInt(p, 10) || 0)
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2]
  if (parts.length === 2) return parts[0] * 60 + parts[1]
  return parts[0] || 0
}

export function millisecondsToVttTime (ms: number): string {
  const totalSec = Math.floor((ms || 0) / 1000)
  const milli = Math.floor((ms || 0) % 1000)
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(milli).padStart(3, '0')}`
}

export function hasUserRight (role: UserRoleType, _right: UserRightType): boolean {
  if (role === UserRole.ADMINISTRATOR) return true
  if (role === UserRole.MODERATOR) {
    return [ UserRight.MANAGE_ABUSES, UserRight.MANAGE_VIDEO_BLACKLIST, UserRight.SEE_ALL_VIDEOS, UserRight.SEE_ALL_COMMENTS ].includes(_right as any)
  }
  return false
}

export function canVideoFileBeEdited (state: VideoStateType): boolean {
  return state === VideoState.PUBLISHED
}

export function getAllPrivacies (): import('@peertube/peertube-models').VideoPrivacyType[] {
  return [
    VideoPrivacy.PUBLIC,
    VideoPrivacy.UNLISTED,
    VideoPrivacy.PRIVATE,
    VideoPrivacy.INTERNAL,
    VideoPrivacy.PASSWORD_PROTECTED
  ]
}

export function getAllFiles (video: any): any[] {
  const files = [ ...(video?.files || []) ]
  for (const sp of video?.streamingPlaylists || []) {
    if (sp.files) files.push(...sp.files)
  }
  return files
}

export function findAppropriateImage<T extends { width?: number }> (images: T[], minWidth: number): T | undefined {
  if (!images || images.length === 0) return undefined
  const sorted = [ ...images ].sort((a, b) => (a.width || 0) - (b.width || 0))
  return sorted.find(i => (i.width || 0) >= minWidth) || sorted[sorted.length - 1]
}

export function buildVideoLink (video: { shortUUID?: string; uuid?: string; url?: string }, baseUrl = ''): string {
  const id = video?.shortUUID || video?.uuid || ''
  return `${baseUrl}/w/${id}`
}

export function decorateVideoLink (options: {
  url: string
  startTime?: number | string
  stopTime?: number | string
  title?: number | boolean | string
  warningTitle?: number | boolean | string
  subtitle?: string
  loop?: boolean
  autoplay?: boolean
  muted?: boolean
  controlBar?: boolean
  peertubeLink?: boolean
  p2p?: boolean
}): string {
  const params = new URLSearchParams()
  if (options.startTime !== undefined && options.startTime !== '') params.set('start', String(options.startTime))
  if (options.stopTime !== undefined && options.stopTime !== '') params.set('stop', String(options.stopTime))
  if (options.subtitle) params.set('subtitle', options.subtitle)
  if (options.loop) params.set('loop', '1')
  if (options.autoplay !== undefined) params.set('autoplay', options.autoplay ? '1' : '0')
  if (options.muted !== undefined) params.set('muted', options.muted ? '1' : '0')
  if (options.controlBar !== undefined) params.set('controlBar', options.controlBar ? '1' : '0')
  if (options.peertubeLink !== undefined) params.set('peertubeLink', options.peertubeLink ? '1' : '0')
  if (options.p2p !== undefined) params.set('p2p', options.p2p ? '1' : '0')
  const qs = params.toString()
  return qs ? `${options.url}?${qs}` : options.url
}

export function buildVideoEmbedLink (video: { shortUUID?: string; uuid?: string }, baseUrl = ''): string {
  const id = video?.shortUUID || video?.uuid || ''
  return `${baseUrl}/videos/embed/${id}`
}

export function buildPlaylistEmbedLink (playlist: { shortUUID?: string; uuid?: string }, baseUrl = ''): string {
  const id = playlist?.shortUUID || playlist?.uuid || ''
  return `${baseUrl}/video-playlists/embed/${id}`
}

export function decoratePlaylistLink (options: { url: string; playlistPosition?: number }): string {
  if (options.playlistPosition !== undefined) {
    return `${options.url};p=${options.playlistPosition}`
  }
  return options.url
}

export function getExternalAuthHref (
  apiUrl: string,
  pluginNameOrAuth: string | { npmName: string; authName: string },
  authName?: string
): string {
  if (typeof pluginNameOrAuth === 'object') {
    return `${apiUrl}/plugins/${pluginNameOrAuth.npmName}/router/auth/${pluginNameOrAuth.authName}`
  }
  return `${apiUrl}/plugins/${pluginNameOrAuth}/router/auth/${authName || ''}`
}

export function getVideoRSSFeeds (options: string | number | { url?: string; video?: any; titles?: any }): any[] {
  const id = typeof options === 'object' ? (options.video?.id || '') : options
  const title = typeof options === 'object' ? (options.titles?.videoFeed || 'Video RSS') : 'RSS'
  return [ { format: 'rss', label: 'RSS', title, url: `/feeds/videos.xml?videoId=${id}` } ]
}

export function getPlaylistRSSFeeds (options: string | number | { url?: string; playlist?: any; titles?: any }): any[] {
  const id = typeof options === 'object' ? (options.playlist?.id || '') : options
  const title = typeof options === 'object' ? (options.titles?.playlistPodcastFeed || 'Playlist RSS') : 'RSS'
  return [ { format: 'rss', label: 'RSS', title, url: `/feeds/videos.xml?videoPlaylistId=${id}` } ]
}

export function getChannelRSSFeeds (options: string | number | { url?: string; channel?: any; titles?: any }): any[] {
  const id = typeof options === 'object' ? (options.channel?.id || '') : options
  const title = typeof options === 'object' ? (options.titles?.channelVideosFeed || 'Channel RSS') : 'RSS'
  return [ { format: 'rss', label: 'RSS', title, url: `/feeds/videos.xml?videoChannelId=${id}` } ]
}

export function getChannelPodcastFeed (
  originUrlOrId: string | number,
  channel?: { id: number | string },
  feedType?: 'video' | 'audio'
): string {
  if (channel) {
    const typeParam = feedType ? `&type=${feedType}` : ''
    return `${originUrlOrId}/feeds/podcast/videos.xml?videoChannelId=${channel.id}${typeParam}`
  }
  return `/feeds/podcast/videos.xml?videoChannelId=${originUrlOrId}`
}

export function getInstanceRSSFeed (options?: { url?: string; title?: string }): { title: string; url: string } {
  return {
    title: options?.title || 'Videos feed',
    url: `${options?.url || ''}/feeds/videos.xml`
  }
}

export function getDefaultSanitizedTags (): string[] {
  return [ 'a', 'b', 'blockquote', 'br', 'code', 'em', 'h1', 'h2', 'h3', 'h4', 'hr', 'i', 'li', 'ol', 'p', 'pre', 'strong', 'ul' ]
}

export function getDefaultSanitizedHrefAttributes (): string[] {
  return [ 'href', 'src', 'alt', 'title', 'target', 'rel', 'class' ]
}

export function getDefaultSanitizedSchemes (): string[] {
  return [ 'http', 'https', 'mailto' ]
}
