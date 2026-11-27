export interface SimpleStorageLike {
  getItem (key: string): string | null
  setItem (key: string, value: any): void
  removeItem (key: string): void
}

export class OAuthUserTokens {
  accessToken: string
  refreshToken: string
  tokenType: string

  constructor (hash: { accessToken?: string; refreshToken?: string; tokenType?: string } = {}) {
    this.accessToken = hash.accessToken || ''
    this.refreshToken = hash.refreshToken || ''
    this.tokenType = hash.tokenType || 'Bearer'
  }

  static getUserTokens (storage: Storage | SimpleStorageLike): OAuthUserTokens | undefined {
    const accessToken = storage.getItem(UserLocalStorageKeys.ACCESS_TOKEN)
    if (!accessToken) return undefined
    return new OAuthUserTokens({
      accessToken,
      refreshToken: storage.getItem(UserLocalStorageKeys.REFRESH_TOKEN) || '',
      tokenType: storage.getItem(UserLocalStorageKeys.TOKEN_TYPE) || 'Bearer'
    })
  }

  static saveToLocalStorage (storage: Storage | SimpleStorageLike, tokens: OAuthUserTokens) {
    if (!tokens) return
    storage.setItem(UserLocalStorageKeys.ACCESS_TOKEN, tokens.accessToken || '')
    storage.setItem(UserLocalStorageKeys.REFRESH_TOKEN, tokens.refreshToken || '')
    storage.setItem(UserLocalStorageKeys.TOKEN_TYPE, tokens.tokenType || 'Bearer')
  }

  static flushLocalStorage (storage: Storage | SimpleStorageLike) {
    storage.removeItem(UserLocalStorageKeys.ACCESS_TOKEN)
    storage.removeItem(UserLocalStorageKeys.REFRESH_TOKEN)
    storage.removeItem(UserLocalStorageKeys.TOKEN_TYPE)
  }
}

export const UserLocalStorageKeys = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  TOKEN_TYPE: 'token_type',
  ID: 'id',
  USERNAME: 'username',
  EMAIL: 'email',
  ROLE: 'role',
  NSFW_POLICY: 'nsfw_policy',
  NSFW_FLAGS_DISPLAYED: 'nsfw_flags_displayed',
  NSFW_FLAGS_WARNED: 'nsfw_flags_warned',
  NSFW_FLAGS_BLURRED: 'nsfw_flags_blurred',
  NSFW_FLAGS_HIDDEN: 'nsfw_flags_hidden',
  AUTO_PLAY_VIDEO: 'auto_play_video',
  AUTO_PLAY_NEXT_VIDEO: 'auto_play_next_video',
  AUTO_PLAY_VIDEO_PLAYLIST: 'auto_play_video_playlist',
  AUTO_PLAY_NEXT_VIDEO_PLAYLIST: 'auto_play_next_video_playlist',
  P2P_ENABLED: 'p2p_enabled',
  VIDEOS_HISTORY_ENABLED: 'videos_history_enabled',
  VIDEO_LANGUAGES: 'video_languages',
  THEME: 'theme',
  LAST_ACTIVE_THEME: 'last_active_theme',
  ACCOUNT: 'account'
} as const
