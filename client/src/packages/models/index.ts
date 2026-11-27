export const HttpStatusCode = {
  OK_200: 200,
  CREATED_201: 201,
  NO_CONTENT_204: 204,
  BAD_REQUEST_400: 400,
  UNAUTHORIZED_401: 401,
  FORBIDDEN_403: 403,
  NOT_FOUND_404: 404,
  REQUEST_TIMEOUT_408: 408,
  CONFLICT_409: 409,
  PAYLOAD_TOO_LARGE_413: 413,
  UNSUPPORTED_MEDIA_TYPE_415: 415,
  I_AM_A_TEAPOT_418: 418,
  UNPROCESSABLE_ENTITY_422: 422,
  TOO_MANY_REQUESTS_429: 429,
  INTERNAL_SERVER_ERROR_500: 500,
  BAD_GATEWAY_502: 502,
  SERVICE_UNAVAILABLE_503: 503
} as const
export type HttpStatusCodeType = typeof HttpStatusCode[keyof typeof HttpStatusCode]

export const ServerErrorCode = {
  UNKNOWN_ERROR: 'unknown_error',
  MAX_INSTANCE_VIDEOS_QUOTA_EXCEEDED: 'max_instance_videos_quota_exceeded',
  MAX_USER_VIDEO_QUOTA_EXCEEDED: 'max_user_video_quota_exceeded',
  MAX_USER_VIDEO_QUOTA_EXCEEDED_FOR_USER_EXPORT: 'max_user_video_quota_exceeded_for_user_export',
  MISSING_TWO_FACTOR: 'missing_two_factor',
  INVALID_INPUT_PARAMETERS: 'invalid_input_parameters',
  VIDEO_REQUIRES_PASSWORD: 'video_requires_password',
  INCORRECT_VIDEO_PASSWORD: 'incorrect_video_password',
  DOES_NOT_RESPECT_FOLLOW_CONSTRAINTS: 'does_not_respect_follow_constraints',
  INVALID_GRANT: 'invalid_grant',
  ACCOUNT_BLOCKED: 'account_blocked',
  ACCOUNT_WAITING_FOR_APPROVAL: 'account_waiting_for_approval',
  ACCOUNT_APPROVAL_REJECTED: 'account_approval_rejected',
  INVALID_TWO_FACTOR: 'invalid_two_factor',
  TOO_LONG_PASSWORD: 'too_long_password',
  EMAIL_NOT_VERIFIED: 'email_not_verified',
  INCORRECT_FILES_IN_TORRENT: 'incorrect_files_in_torrent',
  MAX_INSTANCE_LIVES_LIMIT_REACHED: 'max_instance_lives_limit_reached',
  MAX_USER_LIVES_LIMIT_REACHED: 'max_user_lives_limit_reached',
  COMMENT_NOT_ASSOCIATED_TO_VIDEO: 'comment_not_associated_to_video'
} as const

export const UserRole = {
  ADMINISTRATOR: 0,
  MODERATOR: 1,
  USER: 2
} as const
export type UserRoleType = typeof UserRole[keyof typeof UserRole]

export const UserRight = {
  ALL: 0,
  MANAGE_USERS: 1,
  MANAGE_SERVER_FOLLOW: 2,
  MANAGE_ABUSES: 3,
  MANAGE_VIDEO_BLACKLIST: 4,
  MANAGE_VIDEO_REDUNDANCIES: 5,
  MANAGE_JOBS: 6,
  MANAGE_LOGS: 7,
  MANAGE_CONFIGURATION: 8,
  MANAGE_ANY_VIDEO: 9,
  SEE_ALL_VIDEOS: 10,
  MANAGE_ANY_VIDEO_CHANNEL: 11,
  MANAGE_ANY_VIDEO_PLAYLIST: 12,
  MANAGE_PLUGINS: 13,
  MANAGE_ACCOUNTS_BLOCKLIST: 14,
  MANAGE_SERVER_ACCOUNTS_BLOCKLIST: 14,
  MANAGE_SERVERS_BLOCKLIST: 15,
  MANAGE_SERVER_SERVERS_BLOCKLIST: 15,
  MANAGE_REGISTRATIONS: 16,
  MANAGE_DEBUG: 17,
  MANAGE_RUNNERS: 18,
  MANAGE_WATCHED_WORDS_LISTS: 19,
  MANAGE_INSTANCE_WATCHED_WORDS: 19,
  MANAGE_AUTOMATIC_TAGS: 20,
  MANAGE_INSTANCE_AUTO_TAGS: 20,
  SEE_ALL_COMMENTS: 21,
  MANAGE_ANY_VIDEO_COMMENT: 22,
  MANAGE_SERVER_BLOCKLIST_SUBSCRIPTIONS: 23,
  UPDATE_ANY_VIDEO: 24,
  REMOVE_ANY_VIDEO: 25,
  MANAGE_VIDEO_IMPORTS: 26
} as const
export type UserRightType = typeof UserRight[keyof typeof UserRight]

export const UserAdminFlag = {
  NONE: 0,
  BYPASS_VIDEO_AUTO_BLACKLIST: 1
} as const
export type UserAdminFlagType = typeof UserAdminFlag[keyof typeof UserAdminFlag]

export const VideoPrivacy = {
  PUBLIC: 1,
  UNLISTED: 2,
  PRIVATE: 3,
  INTERNAL: 4,
  PASSWORD_PROTECTED: 5
} as const
export type VideoPrivacyType = typeof VideoPrivacy[keyof typeof VideoPrivacy]

export const VideoState = {
  PUBLISHED: 1,
  TO_TRANSCODE: 2,
  TO_IMPORT: 3,
  WAITING_FOR_LIVE: 4,
  LIVE_ENDED: 5,
  TO_MOVE_TO_EXTERNAL_STORAGE: 6,
  TRANSCODING_FAILED: 7,
  TO_MOVE_TO_EXTERNAL_STORAGE_FAILED: 8,
  TO_EDIT: 9,
  TO_IMPORT_FAILED: 10
} as const
export type VideoStateType = typeof VideoState[keyof typeof VideoState]

export const VideoCommentPolicy = {
  ENABLED: 1,
  DISABLED: 2,
  REQUIRES_APPROVAL: 3
} as const
export type VideoCommentPolicyType = typeof VideoCommentPolicy[keyof typeof VideoCommentPolicy]

export const VideoEmbedPrivacyPolicy = {
  ALL_ALLOWED: 1,
  ALLOWLIST: 2,
  DISABLED: 3
} as const
export type VideoEmbedPrivacyPolicyType = typeof VideoEmbedPrivacyPolicy[keyof typeof VideoEmbedPrivacyPolicy]

export const VideoPlaylistPrivacy = {
  PUBLIC: 1,
  UNLISTED: 2,
  PRIVATE: 3
} as const
export type VideoPlaylistPrivacyType = typeof VideoPlaylistPrivacy[keyof typeof VideoPlaylistPrivacy]
export type VideoPlaylistPrivacyConstant = ConstantLabel<VideoPlaylistPrivacyType>

export const VideoPlaylistType = {
  REGULAR: 1,
  WATCH_LATER: 2
} as const
export type VideoPlaylistType = typeof VideoPlaylistType[keyof typeof VideoPlaylistType]

export const VideoImportState = {
  PENDING: 1,
  SUCCESS: 2,
  FAILED: 3,
  REJECTED: 4,
  CANCELLED: 5,
  PROCESSING: 6
} as const
export type VideoImportStateType = typeof VideoImportState[keyof typeof VideoImportState]
export const RETRYABLE_VIDEO_IMPORT_STATES: VideoImportStateType[] = [ VideoImportState.FAILED ]

export const UserImportState = {
  PENDING: 1,
  PROCESSING: 2,
  SUCCESS: 3,
  ERRORED: 4
} as const

export const UserExportState = {
  PENDING: 1,
  PROCESSING: 2,
  COMPLETED: 3,
  ERRORED: 4
} as const

export const AbuseState = {
  PENDING: 1,
  REJECTED: 2,
  ACCEPTED: 3
} as const
export type AbuseStateType = typeof AbuseState[keyof typeof AbuseState]

export const UserRegistrationState = {
  PENDING: 1,
  REJECTED: 2,
  ACCEPTED: 3
} as const
export type UserRegistrationStateType = typeof UserRegistrationState[keyof typeof UserRegistrationState]

export const ChangeOwnershipState = {
  WAITING: 1,
  PENDING: 1,
  ACCEPTED: 2,
  REFUSED: 3,
  REJECTED: 3
} as const
export type ChangeOwnershipStateType = typeof ChangeOwnershipState[keyof typeof ChangeOwnershipState]

export const JobState = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  FAILED: 'failed',
  WAITING: 'waiting',
  WAIT: 'wait',
  WAITING_CHILDREN: 'waiting-children',
  PRIORITIZED: 'prioritized',
  DELAYED: 'delayed'
} as const
export type JobState = typeof JobState[keyof typeof JobState]

export const RunnerJobState = {
  PENDING: 1,
  PROCESSING: 2,
  COMPLETED: 3,
  FAILED: 4,
  WAITING_FOR_PARENT_JOB: 5,
  CANCELLED: 6,
  ERRORED: 7,
  PARENT_ERRORED: 8
} as const
export type RunnerJobStateType = typeof RunnerJobState[keyof typeof RunnerJobState]

export const LiveVideoLatencyMode = {
  DEFAULT: 1,
  HIGH_LATENCY: 2,
  SMALL_LATENCY: 3
} as const
export type LiveVideoLatencyModeType = typeof LiveVideoLatencyMode[keyof typeof LiveVideoLatencyMode]

export const LiveVideoError = {
  QUOTA_EXCEEDED: 1,
  BLACKLISTED: 2,
  DURATION_EXCEEDED: 3,
  UNKNOWN_ERROR: 4,
  BAD_SOCKET_HEALTH: 5,
  FFMPEG_ERROR: 6,
  RUNNER_JOB_CANCEL: 7,
  RUNNER_JOB_ERROR: 8,
  INVALID_INPUT_VIDEO_STREAM: 9
} as const
export type LiveVideoErrorType = typeof LiveVideoError[keyof typeof LiveVideoError]

export const VideoBlacklistType = {
  MANUAL: 1,
  AUTO_BEFORE_PUBLISHED: 2,
  AUTO_BY_INSTANCE_POLICY: 3,
  AUTO_BY_AUTO_TAG_POLICY: 4
} as const
export type VideoBlacklistType_Type = typeof VideoBlacklistType[keyof typeof VideoBlacklistType]

export const VideoInclude = {
  NONE: 0,
  NOT_PUBLISHED_STATE: 1,
  BLACKLISTED: 2,
  BLOCKED_OWNER: 4,
  FILES: 8,
  SOURCE: 16,
  AUTOMATIC_TAGS: 32
} as const

export const PluginType = {
  PLUGIN: 1,
  THEME: 2
} as const
export type PluginType_Type = typeof PluginType[keyof typeof PluginType]

export const VideoChannelCollaboratorState = {
  WAITING_FOR_ACCEPTANCE: 1,
  PENDING: 1,
  ACCEPTED: 2
} as const

export const VideoStreamingPlaylistType = {
  HLS: 1
} as const

export const VideoResolution = {
  H_NOVIDEO: 0,
  H_144P: 144,
  H_240P: 240,
  H_360P: 360,
  H_480P: 480,
  H_720P: 720,
  H_1080P: 1080,
  H_1440P: 1440,
  H_4K: 2160
} as const

export const UserNewFeatureInfo = {
  NONE: 0,
  CHANNEL_COLLABORATION: 1
} as const
export type UserNewFeatureInfoType = number
export interface UserNewFeatureInfoRead {
  feature: UserNewFeatureInfoType
}

export const VIDEO_CHANNEL_STATS_DAYS_ALL_TIME = -1
export const VIDEO_CHANNEL_STATS_DAYS_DEFAULT = 30
export const VIDEO_CHANNEL_STATS_DAYS_OPTIONS = [7, 30, 90, 365, -1]
export type VideoChannelStatsDays = number
export type VideoChannelStatsGroupInterval = 'hour' | 'day' | 'week' | 'month'
export function getVideoChannelStatsGroupInterval (days: number): VideoChannelStatsGroupInterval {
  if (days <= 7 && days > 0) return 'hour'
  if (days > 90 || days === -1) return 'month'
  return 'day'
}

export type NSFWPolicyType = 'do_not_list' | 'blur' | 'display'
export const NSFWFlag = {
  NONE: 0,
  VIOLENCE: 1,
  VIOLENT: 1,
  EXPLICIT_SEX: 2
} as const
export type NSFWFlag = number
export type VideoLicenceType = number
export type VideoSortField = string
export type VideoFilter = 'local' | 'all-local' | 'all'
export type UserVideoRateType = 'like' | 'dislike' | 'none'
export type SearchTargetType = 'local' | 'search-index'
export type BroadcastMessageLevel = 'info' | 'warning' | 'error'
export const FeedFormat = {
  RSS: 'rss',
  ATOM: 'atom',
  JSON: 'json'
} as const
export type FeedFormat = typeof FeedFormat[keyof typeof FeedFormat]
export type PlayerMode = 'p2p-media-loader' | 'web-video'
export type PlayerTheme = 'default' | 'peertube' | 'galaxy' | 'lucide' | string
export type LogoType = 'header-square' | 'header-wide' | 'favicon' | 'opengraph'
export type FollowState = 'pending' | 'accepted' | 'rejected'
export type ServerLogLevel = 'debug' | 'info' | 'warn' | 'error'
export type JobType = string
export type RunnerJobType = string
export type StreamSyncStateType = number
export type AutomaticTagAvailableType = string
export const FileStorage = {
  FILE_SYSTEM: 0,
  OBJECT_STORAGE: 1
} as const
export type FileStorage = typeof FileStorage[keyof typeof FileStorage]
export type LiveVideoEventType = string
export type LiveVideoEventPayload = any
export type PluginClientScope =
  | 'common'
  | 'video-watch'
  | 'search'
  | 'signup'
  | 'login'
  | 'admin'
  | 'admin-comments'
  | 'admin-users'
  | 'admin-plugin'
  | 'my-library'
  | 'my-account'
  | 'video-channel'
  | 'video-edit'
  | string
export type ClientActionHookName = string
export type ClientFilterHookName = string
export type ClientHookName = string
export type ClientDoActionName = string
export type ClientDoActionCallback = (...args: any[]) => any
export type ClientHook = any

export interface ConstantLabel<T = any> {
  id: T
  label: string
  description?: string
}

export interface ResultList<T> {
  total: number
  data: T[]
}

export interface ActorImage {
  width: number
  path: string
  fileUrl?: string
  createdAt?: string | Date
  updatedAt?: string | Date
}

export interface Actor {
  id: number
  name: string
  displayName: string
  url: string
  host: string
  avatars: ActorImage[]
  avatar?: ActorImage
  followersCount?: number
  followingCount?: number
  hostRedundancyAllowed?: boolean
  mutedByInstance?: boolean
  mutedServerByInstance?: boolean
  createdAt?: string | Date
  updatedAt?: string | Date
}

export interface AccountSummary {
  id: number
  name: string
  displayName: string
  url: string
  host: string
  avatars: ActorImage[]
  avatar?: ActorImage
  userId?: number
  description?: string
}

export interface Account extends Actor {
  description?: string
  userId?: number
}

export interface VideoChannelSummary {
  id: number
  name: string
  displayName: string
  url: string
  host: string
  avatars: ActorImage[]
  avatar?: ActorImage
}

export interface VideoChannel extends Actor {
  description?: string
  support?: string
  isLocal?: boolean
  banners?: ActorImage[]
  ownerAccount?: AccountSummary
  videosCount?: number
  viewsPerDay?: any[]
  publicEmail?: string
  bannerUrl?: string
  viewsGroupInterval?: any
  totalViews?: number
  ownerBy?: string
}

export interface UserVideoChannel extends VideoChannel {
  ownerAccountId?: number
  ownerAccountName?: string
}

export interface VideoFile {
  id?: number
  resolution: ConstantLabel<number>
  size: number
  fps?: number
  magnetUri?: string
  torrentUrl?: string
  torrentDownloadUrl?: string
  fileUrl: string
  fileDownloadUrl?: string
  metadataUrl?: string
  hasAudio?: boolean
  hasVideo?: boolean
  storage?: FileStorage
}

export interface Video {
  id: number
  uuid: string
  shortUUID: string
  url: string
  name: string
  category: ConstantLabel<number>
  licence: ConstantLabel<number>
  language: ConstantLabel<string>
  privacy: ConstantLabel<VideoPrivacyType>
  nsfw: boolean
  nsfwFlags: number
  nsfwSummary?: string
  truncatedDescription?: string
  description?: string
  isLocal: boolean
  duration: number
  aspectRatio?: number
  views: number
  viewers?: number
  likes: number
  dislikes: number
  thumbnailPath: string
  previewPath: string
  embedPath: string
  embedUrl?: string
  thumbnails?: any[]
  downloads?: number
  videoSource?: any
  createdAt: string | Date
  updatedAt: string | Date
  publishedAt: string | Date
  originallyPublishedAt?: string | Date | null
  isLive: boolean
  state?: ConstantLabel<VideoStateType>
  account: AccountSummary
  channel: VideoChannelSummary
  userHistory?: { currentTime: number }
  scheduledUpdate?: VideoScheduleUpdate
  blacklisted?: boolean
  blacklistedReason?: string
  waitTranscoding?: boolean
  liveSchedules?: any[]
  files?: VideoFile[]
  streamingPlaylists?: any[]
  tags?: string[]
  support?: string
  commentsEnabled?: boolean
  commentsPolicy?: ConstantLabel<VideoCommentPolicyType>
  downloadEnabled?: boolean
  embedPrivacyPolicy?: ConstantLabel<VideoEmbedPrivacyPolicyType>
  descriptionPath?: string
  inputFileUpdatedAt?: string | Date
  trackerUrls?: string[]
}

export interface VideoDetails extends Video {
  description: string
  support: string
  channel: VideoChannel
  account: Account
  tags: string[]
  files: VideoFile[]
  streamingPlaylists: any[]
  commentsCount?: number
  commentsEnabled: boolean
  commentsPolicy: ConstantLabel<VideoCommentPolicyType>
  downloadEnabled: boolean
  videoPasswords?: VideoPassword[]
  hasVideoFile?: boolean
  hasHLSPlaylist?: boolean
  hasWebVideoFiles?: boolean
  pluginData?: Record<string, any>
  thumbnails?: any[]
  downloads?: number
}

export interface UserNotificationSetting {
  newVideoFromSubscription?: number
  newCommentOnMyVideo?: number
  abuseAsModerator?: number
  abuseStateChange?: number
  abuseNewMessage?: number
  automaticBlocklist?: number
  videoAutoBlacklistAsModerator?: number
  blacklistOnMyVideo?: number
  myVideoPublished?: number
  myVideoImportFinished?: number
  newFollow?: number
  newUserRegistration?: number
  commentMention?: number
  newInstanceFollower?: number
  autoInstanceFollowing?: number
  myVideoStudioEditionFinished?: number
  myVideoTranscriptionGenerated?: number
  runnerJobFailed?: number
  newPeerTubeVersion?: number
  newPluginVersion?: number
  [key: string]: number | undefined
}
export const UserNotificationSettingValue = {
  NONE: 0,
  WEB: 1,
  EMAIL: 2
} as const
export type UserNotificationSettingValue = number

export interface User {
  id: number
  username: string
  email: string
  pendingEmail: string | null
  emailVerified: boolean
  nsfwPolicy: NSFWPolicyType
  nsfwFlagsDisplayed: number
  nsfwFlagsHidden: number
  nsfwFlagsWarned: number
  nsfwFlagsBlurred: number
  adminFlags?: UserAdminFlagType
  autoPlayVideo: boolean
  autoPlayNextVideo: boolean
  autoPlayNextVideoPlaylist: boolean
  p2pEnabled: boolean
  videosHistoryEnabled: boolean
  videoLanguages: string[]
  role: { id: UserRoleType; label: string }
  videoQuota: number
  videoQuotaDaily: number
  videoQuotaUsed?: number
  videoQuotaUsedDaily?: number
  videosCount?: number
  videoCommentsCount?: number
  abusesCount?: number
  abusesAcceptedCount?: number
  abusesCreatedCount?: number
  theme: string
  account: Account
  notificationSettings?: UserNotificationSetting
  videoChannels?: UserVideoChannel[]
  videoChannelCollaborations?: any[]
  specialPlaylists?: any[]
  blocked: boolean
  blockedReason?: string
  noInstanceConfigWarningModal: boolean
  noWelcomeModal: boolean
  noAccountSetupWarningModal: boolean
  pluginAuth: string | null
  lastLoginDate: Date | null
  twoFactorEnabled: boolean
  language: string
  newFeaturesInfoRead: number
  createdAt: Date
}
export type MyUser = User
export type MyUserSpecialPlaylist = any

export interface OAuthClientLocal {
  client_id: string
  client_secret: string
}

export interface UserLogin {
  access_token: string
  refresh_token: string
  token_type: string
  expires_in?: number
}

export interface UserRefreshToken {
  access_token: string
  refresh_token: string
  token_type: string
}

export interface ServerConfigPlugin {
  name: string
  version: string
  description?: string
  clientScripts?: Record<string, { script: string; scopes: PluginClientScope[] }>
  css?: string[]
  latestVersion?: string
}

export interface ServerConfigTheme extends ServerConfigPlugin {
  css: string[]
  default?: string
  customization?: Record<string, string | null>
}

export interface ServerConfig {
  instance: {
    name: string
    shortDescription: string
    defaultClientRoute: string
    isNSFW: boolean
    defaultNSFWPolicy: NSFWPolicyType
    customizations: {
      javascript: string
      css: string
    }
    logo: { type: LogoType; fileUrl: string; width: number }[]
    banner?: { fileUrl: string; width: number }[]
    banners?: { fileUrl: string; width: number }[]
    avatar?: { fileUrl: string; width: number }[]
    avatars?: { fileUrl: string; width: number }[]
    serverCountry?: string
    support?: { text?: string; [key: string]: any }
    social?: Record<string, any>
    maintenanceLifetime?: string
    businessModel?: string
    hardwareInformation?: string
    terms?: string
    codeOfConduct?: string
    creationReason?: string
    moderationInformation?: string
    administrator?: string
  }
  search: {
    remoteUri: {
      users: boolean
      anonymous: boolean
    }
    searchIndex: {
      enabled: boolean
      url: string
      disableLocalSearch: boolean
      isDefaultSearch: boolean
    }
  }
  plugin: {
    registered: ServerConfigPlugin[]
    registeredExternalAuths?: RegisteredExternalAuthConfig[]
    registeredIdAndPassAuths?: any[]
  }
  theme: {
    registered: ServerConfigTheme[]
    builtIn: { name: string }[]
    default: string
    colors?: Record<string, any>
    customization?: Record<string, string | null>
  }
  email: {
    enabled: boolean
  }
  contactForm: {
    enabled: boolean
  }
  signup: {
    allowed: boolean
    allowedForCurrentIP: boolean
    requiresEmailVerification: boolean
    requiresApproval: boolean
    minimumAge: number
  }
  transcoding: {
    hls: { enabled: boolean; splitAudioAndVideo?: boolean }
    webVideos: { enabled: boolean }
    web_videos?: { enabled: boolean }
    enabledResolutions: number[]
    remoteRunners: { enabled: boolean }
    availableProfiles?: string[]
    alwaysTranscodePodcastOptimizedAudio?: boolean
  }
  live: {
    enabled: boolean
    allowReplay: boolean
    latencySetting: { enabled: boolean }
    maxDuration: number
    maxInstanceLives: number
    maxUserLives: number
    transcoding: {
      enabled: boolean
      enabledResolutions: number[]
      remoteRunners: { enabled: boolean }
      availableProfiles?: string[]
    }
    rtmp?: { port: number }
    rtmps?: { enabled: boolean; port: number }
    dvr?: { enabled: boolean; maxWindow?: number }
  }
  videoStudio: {
    enabled: boolean
    remoteRunners: { enabled: boolean }
    splitAudioAndVideo?: { enabled: boolean }
  }
  videoTranscription: {
    enabled: boolean
    remoteRunners: { enabled: boolean }
  }
  storyboards: {
    enabled: boolean
    remoteRunners: { enabled: boolean }
  }
  videoChannels: {
    maxPerUser: number
  }
  import: {
    videos: {
      concurrency: number
      http: { enabled: boolean }
      torrent: { enabled: boolean }
    }
    users?: { enabled: boolean }
    videoChannelSynchronization: {
      enabled: boolean
      maxPerUser: number
    }
  }
  export: {
    users: {
      enabled: boolean
      exportExpiration: number
      maxUserExportSize: number
    }
  }
  autoBlacklist: {
    videos: {
      ofUsers: { enabled: boolean }
    }
  }
  trending: {
    videos: {
      intervalDays: number
      algorithms: {
        enabled: string[]
        default: string
      }
    }
  }
  tracker: {
    enabled: boolean
  }
  federation?: {
    enabled: boolean
    publicLog?: boolean
  }
  blocklist?: {
    enabled: boolean
    publicLog?: { enabled: boolean }
  }
  webrtc?: {
    enabled: boolean
    trackerUrls?: string[]
    stunServers?: string[]
  }
  followings: {
    instance: {
      autoFollowIndex: { indexUrl: string }
    }
  }
  homepage: {
    enabled: boolean
  }
  views: {
    videos: {
      watchingInterval: { anonymous: number; users: number }
      local?: { enabled: boolean; maxAge?: number }
    }
  }
  broadcastMessage: {
    enabled: boolean
    message: string
    level: BroadcastMessageLevel
    dismissable: boolean
  }
  openTelemetry?: {
    metrics?: { enabled: boolean; playbackStatsInterval?: number }
  }
  client: {
    header: {
      hideInstanceName: boolean
    }
    videos: {
      miniature: { preferAuthorDisplayName: boolean }
      resumableUpload: { maxChunkSize: number }
    }
    browseVideos: {
      defaultSort: string
      defaultScope: string
    }
    openInApp: {
      android: { intent: { enabled: boolean; host: string; scheme: string; fallbackUrl: string } }
      ios: { enabled: boolean; host: string; fallbackUrl: string }
    }
    menu: {
      login: { redirectOnLoginToAdminIfAdmin: boolean }
    }
    newFeaturesInfo?: boolean
  }
  logo?: {
    file?: any
    headerSquare?: { file?: any; [key: string]: any }
    headerWide?: { file?: any; [key: string]: any }
    favicon?: { file?: any; [key: string]: any }
  }
  fieldsConstraints?: {
    users?: {
      password?: { min: number; max: number; minLength: number; maxLength: number }
    }
    [key: string]: any
  }
  avatar: {
    file: FileConstraints
    extensions: string[]
  }
  banner: {
    file: FileConstraints
  }
  video: {
    image: FileConstraints
    file: FileConstraints & { update?: { enabled: boolean } }
  }
  videoFile?: {
    extensions?: string[]
    size?: { max: number }
    update?: { enabled: boolean }
  }
  videoCaption: {
    file: FileConstraints
  }
  user: {
    history: { videos: { enabled: boolean } }
    videoQuota: number
    videoQuotaDaily: number
    defaultChannelName: string
  }
  defaults: {
    publish: {
      downloadEnabled: boolean
      commentsPolicy: VideoCommentPolicyType
      privacy: VideoPrivacyType
      licence: VideoLicenceType
    }
    p2p: {
      webapp: { enabled: boolean }
      embed: { enabled: boolean }
    }
    player: {
      autoPlay: boolean
      theme?: PlayerTheme
    }
    live?: {
      rtmp?: { port: number }
      rtmps?: { enabled: boolean; port: number }
      [key: string]: any
    }
  }
  serverVersion: string
  serverCommit?: string
  webadmin?: { configuration: { edition: { allowed: boolean } } }
}

export type HTMLServerConfig = ServerConfig

export interface FileConstraints {
  size: { max: number }
  extensions?: string[]
}

export interface ServerStats {
  totalUsers: number
  totalDailyActiveUsers: number
  totalWeeklyActiveUsers: number
  totalMonthlyActiveUsers: number
  totalModerators?: number
  totalAdmins?: number
  totalLocalVideos: number
  totalLocalVideoDownloads?: number
  totalLocalVideoViews: number
  totalLocalVideoComments: number
  totalLocalVideoFilesSize: number
  totalVideos: number
  totalVideoComments: number
  totalLocalVideoChannels: number
  totalLocalPlaylists: number
  totalInstanceFollowers: number
  totalInstanceFollowing: number
  videosRedundancy: VideosRedundancyStats[]
  totalActivityPubMessagesProcessed?: number
  totalActivityPubMessagesSuccesses?: number
  totalActivityPubMessagesErrors?: number
  averageRegistrationRequestResponseTimeMs?: number
}

export interface VideosRedundancyStats {
  strategy: string
  totalSize: number
  totalUsed: number
  totalVideoFiles: number
  totalVideos: number
}

export interface About {
  instance: {
    name: string
    shortDescription: string
    description: string
    terms: string
    codeOfConduct: string
    creationReason: string
    moderationInformation: string
    administrator: string
    maintenanceLifetime: string
    businessModel: string
    hardwareInformation: string
    languages: string[]
    categories: number[]
    banners: ActorImage[]
    avatars: ActorImage[]
  }
}

export interface VideosOverview {
  categories: { category: ConstantLabel<number>; videos: Video[] }[]
  tags: { tag: string; videos: Video[] }[]
  channels: { channel: VideoChannelSummary; videos: Video[] }[]
}

export interface VideoCaption {
  language: ConstantLabel<string>
  captionPath?: string
  fileUrl?: string
  automaticallyGenerated?: boolean
  updatedAt?: string
  action?: 'CREATE' | 'REMOVE' | 'UPDATE'
  captionfile?: any
}

export interface VideoChapter {
  timecode: number
  title: string
}

export interface Storyboard {
  storyboardPath: string
  fileUrl?: string
  totalHeight: number
  totalWidth: number
  spriteHeight: number
  spriteWidth: number
  spriteDuration: number
}

export interface VideoPlaylist {
  id: number
  uuid: string
  shortUUID: string
  url: string
  displayName: string
  description?: string | null
  privacy: ConstantLabel<VideoPlaylistPrivacyType>
  type: ConstantLabel<VideoPlaylistType>
  thumbnailPath: string
  embedPath: string
  embedUrl?: string
  videosLength: number
  isLocal: boolean
  ownerAccount?: AccountSummary
  videoChannel?: VideoChannelSummary
  createdAt: string | Date
  updatedAt: string | Date
}

export interface VideoPlaylistCreate {
  displayName: string
  privacy?: VideoPlaylistPrivacyType
  description?: string
  videoChannelId?: number
  thumbnailfile?: Blob
}
export type VideoPlaylistUpdate = Partial<VideoPlaylistCreate>

export const VideoPlaylistElementType = {
  REGULAR: 1,
  DELETED: 2,
  PRIVATE: 3,
  UNAVAILABLE: 4
} as const
export type VideoPlaylistElementType = typeof VideoPlaylistElementType[keyof typeof VideoPlaylistElementType]

export interface VideoPlaylistElement {
  id: number
  position: number
  startTimestamp?: number
  stopTimestamp?: number
  type: VideoPlaylistElementType
  video?: Video
}

export interface VideoPlaylistElementCreate {
  videoId: number
  startTimestamp?: number
  stopTimestamp?: number
}

export interface VideoCreate {
  channelId: number
  name: string
  category?: number
  licence?: number
  language?: string
  description?: string
  support?: string
  nsfw?: boolean
  nsfwFlags?: number
  nsfwSummary?: string
  tags?: string[]
  privacy?: VideoPrivacyType
  commentsPolicy?: VideoCommentPolicyType
  downloadEnabled?: boolean
  waitTranscoding?: boolean
  scheduleUpdate?: VideoScheduleUpdate
  thumbnailfile?: Blob
  previewfile?: Blob
  videoPasswords?: string[]
  originallyPublishedAt?: string | Date | null
}
export type VideoUpdate = Partial<VideoCreate> & {
  pluginData?: Record<string, any>
}

export interface VideoScheduleUpdate {
  updateAt: string | Date
  privacy?: VideoPrivacyType
}

export interface VideoPassword {
  id: number
  password: string
}

export interface VideoComment {
  id: number
  url: string
  text: string
  threadId: number
  inReplyToCommentId?: number | null
  videoId: number
  createdAt: Date | string
  updatedAt: Date | string
  deletedAt?: Date | string | null
  isDeleted: boolean
  isLocal?: boolean
  by?: string
  heldForReview?: boolean
  totalRepliesFromVideoAuthor: number
  totalReplies: number
  account?: AccountSummary
  video?: Video
}

export interface VideoCommentThreadTree {
  comment: VideoComment
  children: VideoCommentThreadTree[]
  totalChildren?: number
  fetchedChildren?: number
  hasDisplayedChildren?: boolean
}

export interface VideoCommentCreate {
  text: string
}

export interface LiveVideo {
  id?: number
  rtmpUrl?: string
  rtmpsUrl?: string
  streamKey?: string
  saveReplay?: boolean
  replaySettings?: { privacy: VideoPrivacyType }
  permanentLive?: boolean
  latencyMode?: LiveVideoLatencyModeType
  dvrWindow?: number
  schedules?: any[]
}
export type LiveVideoCreate = any
export type LiveVideoUpdate = any
export interface LiveVideoSession {
  id: number
  startDate: string | Date
  endDate?: string | Date
  error?: LiveVideoErrorType
  saveReplay?: boolean
  endingProcessed?: boolean
  replayVideo?: { id: number; uuid: string; shortUUID: string; name: string }
}

export interface UserCreate {
  username: string
  password: string
  email: string
  role: UserRoleType
  videoQuota: number
  videoQuotaDaily: number
  channelName?: string
  adminFlags?: UserAdminFlagType
  pluginAuth?: string
  emailVerified?: boolean
}
export type UserUpdate = Partial<UserCreate>
export interface UserUpdateMe {
  password?: string
  currentPassword?: string
  email?: string
  nsfwPolicy?: NSFWPolicyType
  nsfwFlagsDisplayed?: number
  nsfwFlagsHidden?: number
  nsfwFlagsWarned?: number
  nsfwFlagsBlurred?: number
  autoPlayVideo?: boolean
  autoPlayNextVideo?: boolean
  autoPlayNextVideoPlaylist?: boolean
  p2pEnabled?: boolean
  videosHistoryEnabled?: boolean
  videoLanguages?: string[]
  displayName?: string
  description?: string
  theme?: string
  noInstanceConfigWarningModal?: boolean
  noWelcomeModal?: boolean
  noAccountSetupWarningModal?: boolean
}
export interface UserRegister {
  username: string
  password: string
  email: string
  displayName?: string
  channel?: { name: string; displayName: string }
  registrationReason?: string
}
export interface UserVideoQuota {
  videoQuotaUsed: number
  videoQuotaUsedDaily: number
}
export interface UserNotification {
  id: number
  type: number
  read: boolean
  createdAt: string | Date
  payload?: any
  video?: any
  comment?: any
  abuse?: any
  actorFollow?: any
  videoImport?: any
  account?: any
  userRegistration?: any
  videoBlacklist?: any
  videoStudioTask?: any
}
export interface UserRegistration {
  id: number
  state: ConstantLabel<UserRegistrationStateType>
  username: string
  email: string
  emailVerified?: boolean
  registrationReason: string
  moderationResponse?: string
  accountDisplayName?: string
  channelHandle?: string
  channelDisplayName?: string
  createdAt: string | Date
  updatedAt: string | Date
  user?: { id: number }
}
export interface UserRegistrationRequest {
  username: string
  password: string
  email: string
  displayName?: string
  registrationReason: string
  channel?: { name: string; displayName: string }
}
export interface UserRegistrationUpdateState {
  moderationResponse: string
  preventEmailDelivery?: boolean
}

export interface UserImport {
  id: number
  state: ConstantLabel<number>
  createdAt: string | Date
}
export interface UserExport {
  id: number
  state: ConstantLabel<number>
  size?: number
  fileUrl?: string
  createdAt: string | Date
  expiresOn?: string | Date
}

export interface VideoImport {
  id: number
  targetUrl?: string
  magnetUri?: string
  torrentName?: string
  state: ConstantLabel<VideoImportStateType>
  error?: string
  createdAt: string | Date
  updatedAt: string | Date
  video?: Video
}
export interface VideoImportCreate {
  channelId: number
  targetUrl?: string
  magnetUri?: string
  torrentfile?: Blob
  name?: string
  privacy?: VideoPrivacyType
}

export interface VideoChannelCreate {
  name: string
  displayName?: string
  description?: string
  support?: string
  publicEmail?: string
  bulkVideosSupportUpdate?: boolean
}
export type VideoChannelUpdate = Partial<VideoChannelCreate>
export type VideoChannelActivity = any
export type VideoChannelCollaborator = any
export type VideoChannelSync = any
export type VideoChannelSyncCreate = any

export interface AbuseMessage {
  id: number
  message: string
  createdAt: string | Date
  byModerator: boolean
  account: AccountSummary
}
export type AbusePredefinedReasonsString = string
export interface AdminAbuse {
  id: number
  reason: string
  predefinedReasons?: string[]
  state: ConstantLabel<AbuseStateType>
  moderationComment?: string
  createdAt: string | Date
  updatedAt?: string | Date
  reporterAccount?: AccountSummary
  video?: any
  comment?: any
  flaggedAccount?: AccountSummary
  countMessages?: number
}
export type UserAbuse = AdminAbuse
export interface AbuseUpdate {
  state?: AbuseStateType
  moderationComment?: string
}

export interface ActorFollow {
  id: number
  follower: Actor
  following: Actor
  state: FollowState
  score?: number
  createdAt: string | Date
  updatedAt: string | Date
}

export interface BlockStatus {
  accounts: Record<string, { blockedByServer: boolean; blockedByUser: boolean }>
  hosts: Record<string, { blockedByServer: boolean; blockedByUser: boolean }>
}

export interface BlocklistSubscription {
  id: number
  name?: string
  url: string
  lastSuccessAt?: string | Date
  lastSyncAt?: string | Date
  createdAt?: string | Date
  lastErrorMessage?: string
}

export type BulkRemoveCommentsOfBody = {
  accountName: string
  scope: 'instance' | 'my-videos'
}

export interface TwoFactorEnableResult {
  requestToken: string
  secret: string
  uri: string
}

export interface ChangeOwnership {
  id: number
  state: ConstantLabel<ChangeOwnershipStateType>
  initiatorAccount: AccountSummary
  nextOwnerAccount: AccountSummary
  video: Video
  createdAt: string | Date
}
export type ChangeOwnershipCreate = { username: string }
export type ChangeVideoOwnershipAccept = { channelId: number }

export interface CustomConfig {
  [key: string]: any
}
export interface Debug {
  [key: string]: any
}
export type SendDebugCommand = any

export interface Job {
  id: string
  type: JobType
  state: string
  data: any
  progress?: number
  error?: string
  canCancel?: boolean
  uniqId?: string
  createdAt: string | Date
  finishedOn?: string | Date
  processedOn?: string | Date
}

export interface Runner {
  id: number
  name: string
  description?: string
  ip: string
  lastContact: string | Date
  createdAt: string | Date
  updatedAt: string | Date
}
export interface RunnerJob {
  uuid: string
  type: RunnerJobType
  state: ConstantLabel<RunnerJobStateType>
  payload: any
  privatePayload?: any
  failures: number
  error?: string
  progress?: number
  priority: number
  createdAt: string | Date
  updatedAt: string | Date
  startedAt?: string | Date
  finishedAt?: string | Date
  runner?: { id: number; name: string }
}
export type RunnerJobAdmin = RunnerJob
export interface RunnerRegistrationToken {
  id: number
  registrationToken: string
  registeredRunnersCount: number
  createdAt: string | Date
}

export interface PeerTubePlugin {
  name: string
  type: PluginType_Type
  version: string
  latestVersion?: string
  enabled: boolean
  uninstalled: boolean
  peertubeEngine: string
  description: string
  homepage?: string
  settings?: Record<string, any>
  registeredSettings?: RegisterServerSettingOptions[]
}
export interface PeerTubePluginIndex {
  name: string
  latestVersion: string
  description: string
  homepage?: string
  npmName: string
  popularity?: number
  installed?: boolean
}
export type InstallOrUpdatePlugin = { npmName?: string; path?: string }
export type ManagePlugin = { npmName: string }
export type PluginTranslation = Record<string, Record<string, string>>

export interface RegisterClientFormFieldOptions {
  name: string
  label: string
  type: string
  default?: any
  descriptionHTML?: string
  hidden?: any
  error?: any
  options?: { value: any; label: string }[]
}
export interface RegisterClientRouteOptions {
  route: string
  parentRoute?: string
  menuItem?: any
  onMount?: (el: HTMLElement) => void
}
export interface RegisterClientSettingsScriptOptions {
  isSettingHidden?: (options: any) => boolean
}
export type RegisterClientVideoFieldOptions = { type: string; tab?: string }
export interface RegisterServerSettingOptions {
  name: string
  label: string
  type: string
  default?: any
  descriptionHTML?: string
  private?: boolean
  options?: { value: any; label: string }[]
}
export type PublicServerSetting = any
export type RegisteredServerSettings = Record<string, any>
export type RegisteredExternalAuthConfig = {
  npmName: string
  authName: string
  authDisplayName: string
}

export interface PeerTubeProblemDocument {
  type?: string
  title?: string
  detail?: string
  status?: number
  code?: string
  [key: string]: any
}

export type PlayerChannelSettings = any
export type PlayerVideoSettings = {
  videoCaptions?: VideoCaption[]
  videoChapters?: VideoChapter[]
  storyboards?: Storyboard[]
  [key: string]: any
}
export type PlayerVideoSettingsUpdate = any

export interface RedundancyInformation {
  id: number
  name: string
  url: string
  fileUrl?: string
  createdAt?: string | Date
  expiresOn?: string | Date
  size?: number
  redundancies?: {
    files: any[]
    streamingPlaylists: any[]
  }
}
export type VideoRedundancy = any
export type VideoRedundanciesTarget = 'my-videos' | 'following-servers' | 'remote-videos'

export interface ScopedToken {
  feedToken: string
}

export interface VideoBlacklist {
  id: number
  video: Video
  reason?: string
  unfederated: boolean
  type: VideoBlacklistType_Type
  createdAt: string | Date
  updatedAt: string | Date
}

export interface VideoEmbedPrivacy {
  privacy: VideoEmbedPrivacyPolicyType
  policy?: any
  allowlist?: string[]
  domains?: string[]
}
export type VideoEmbedPrivacyUpdate = Partial<VideoEmbedPrivacy>

export type VideoExistInPlaylist = { playlistId: number; playlistElementId: number; startTimestamp?: number; stopTimestamp?: number }
export type VideosExistInPlaylists = Record<number, VideoExistInPlaylist[]>

export type VideoSource = any
export type VideoStatsOverall = any
export type VideoStatsRetention = any
export type VideoStatsTimeserie = any
export type VideoStatsTimeserieMetric = 'viewers' | 'aggregateWatchTime' | 'downloads'
export type VideoStatsUserAgent = any

export interface VideoStudioTaskCut {
  name: 'cut'
  options: { start?: number; end?: number }
}
export interface VideoStudioTaskRemoveSegments {
  name: 'remove-segments'
  options: { segments: { start: number; end: number }[] }
}
export type VideoStudioTask = VideoStudioTaskCut | VideoStudioTaskRemoveSegments | { name: string; options: any }
export interface VideoStudioCreateEdition {
  tasks: VideoStudioTask[]
}

export type ButtonMarkupData = any
export type ChannelMiniatureMarkupData = any
export type ContainerMarkupData = any
export type EmbedMarkupData = any
export type InstanceAvatarMarkupData = any
export type PlaylistMiniatureMarkupData = any
export type VideoMiniatureMarkupData = any
export type VideosListMarkupData = any
