import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const envPort = process.env.PORT && process.env.PORT !== process.env.NGINX_PORT ? process.env.PORT : process.env.DEFAULT_APP_PORT
const PORT = Number(envPort || 3000)
const HOST = process.env.HOST || '0.0.0.0'
const INSTANCE_NAME = process.env.PT_INSTANCE_NAME || 'PeerTube'

const distCandidates = [
  path.join(__dirname, 'client', 'dist', 'browser'),
  path.join(__dirname, 'client', 'dist')
]
const DIST_DIR = distCandidates.find(dir => fs.existsSync(path.join(dir, 'index.html'))) || distCandidates[0]

// ---------------------------------------------------------------------------
// Seeded In-Memory Data Store
// ---------------------------------------------------------------------------

const nowIso = new Date().toISOString()

function svgThumb (title, bg1, bg2) {
  const safe = String(title).replace(/[<>&"]/g, '')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <circle cx="320" cy="155" r="40" fill="rgba(241,104,13,0.92)"/>
    <polygon points="308,136 344,155 308,174" fill="#ffffff"/>
    <text x="320" y="255" text-anchor="middle" font-family="system-ui,sans-serif" font-size="24" font-weight="600" fill="#ffffff">${safe}</text>
  </svg>`
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
}

const ACCOUNTS = [
  {
    id: 1,
    name: 'root',
    displayName: 'PeerTube Demo',
    host: 'localhost',
    hostRedundancyAllowed: true,
    followingCount: 3,
    followersCount: 142,
    createdAt: '2025-01-10T10:00:00.000Z',
    updatedAt: nowIso,
    url: 'http://localhost:3000/accounts/root',
    description: 'Official demo creator account for PeerTube.',
    userId: 1,
    avatars: [ { path: '/assets/images/default-avatar-account.svg', width: 128, createdAt: nowIso, updatedAt: nowIso } ]
  },
  {
    id: 2,
    name: 'blender_open',
    displayName: 'Blender Open Movies',
    host: 'localhost',
    hostRedundancyAllowed: true,
    followingCount: 1,
    followersCount: 890,
    createdAt: '2025-02-14T12:00:00.000Z',
    updatedAt: nowIso,
    url: 'http://localhost:3000/accounts/blender_open',
    description: 'Creative Commons open animation films.',
    userId: 2,
    avatars: [ { path: '/assets/images/default-avatar-account.svg', width: 128, createdAt: nowIso, updatedAt: nowIso } ]
  }
]

const CHANNELS = [
  {
    id: 1,
    name: 'featured_channel',
    displayName: 'Featured Showcase',
    host: 'localhost',
    hostRedundancyAllowed: true,
    followingCount: 0,
    followersCount: 320,
    createdAt: '2025-01-10T10:00:00.000Z',
    updatedAt: nowIso,
    url: 'http://localhost:3000/video-channels/featured_channel',
    description: 'Curated open-source and Creative Commons films.',
    support: 'Support open federated video hosting on PeerTube.',
    isLocal: true,
    ownerAccount: ACCOUNTS[0],
    avatars: [ { path: '/assets/images/default-avatar-channel.svg', width: 128, createdAt: nowIso, updatedAt: nowIso } ],
    banners: []
  },
  {
    id: 2,
    name: 'open_cinema',
    displayName: 'Open Cinema Studio',
    host: 'localhost',
    hostRedundancyAllowed: true,
    followingCount: 0,
    followersCount: 745,
    createdAt: '2025-02-14T12:00:00.000Z',
    updatedAt: nowIso,
    url: 'http://localhost:3000/video-channels/open_cinema',
    description: 'Short films and technical reels released under open licenses.',
    support: null,
    isLocal: true,
    ownerAccount: ACCOUNTS[1],
    avatars: [ { path: '/assets/images/default-avatar-channel.svg', width: 128, createdAt: nowIso, updatedAt: nowIso } ],
    banners: []
  }
]

const VIDEOS = [
  {
    id: 1,
    uuid: '7f1b52c1-9c9c-4e82-9e77-000000000001',
    shortUUID: '7f1b52c101',
    name: 'Big Buck Bunny — Open Movie Showcase',
    category: { id: 7, label: 'Animations' },
    licence: { id: 1, label: 'Attribution' },
    language: { id: 'en', label: 'English' },
    privacy: { id: 1, label: 'Public' },
    nsfw: false,
    description: 'A giant rabbit with a heart bigger than himself takes a stand for his forest friends. Produced by the Blender Foundation under CC-BY.',
    descriptionPath: '/api/v1/videos/7f1b52c1-9c9c-4e82-9e77-000000000001/description',
    isLocal: true,
    duration: 596,
    views: 18420,
    viewers: 0,
    likes: 912,
    dislikes: 14,
    commentsEnabled: true,
    downloadEnabled: true,
    waitTranscoding: false,
    state: { id: 1, label: 'Published' },
    isLive: false,
    liveSaveReplay: false,
    publishedAt: '2025-11-01T14:00:00.000Z',
    originallyPublishedAt: null,
    createdAt: '2025-11-01T14:00:00.000Z',
    updatedAt: nowIso,
    tags: [ 'animation', 'blender', 'open-source', 'cc-by' ],
    thumbnailPath: svgThumb('Big Buck Bunny', '#1e293b', '#0f766e'),
    previewPath: svgThumb('Big Buck Bunny', '#1e293b', '#0f766e'),
    embedPath: '/videos/embed/7f1b52c1-9c9c-4e82-9e77-000000000001',
    url: 'http://localhost:3000/w/7f1b52c101',
    aspectRatio: 1.7778,
    account: ACCOUNTS[1],
    channel: CHANNELS[1],
    files: [
      {
        id: 101,
        resolution: { id: 720, label: '720p' },
        size: 158008374,
        fps: 24,
        fileUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        fileDownloadUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        magnetUri: '',
        torrentUrl: '',
        torrentDownloadUrl: ''
      }
    ],
    streamingPlaylists: [],
    trackerUrls: []
  },
  {
    id: 2,
    uuid: '7f1b52c1-9c9c-4e82-9e77-000000000002',
    shortUUID: '7f1b52c102',
    name: 'Sintel — Fantasy Short Film (4K Master)',
    category: { id: 12, label: 'Films' },
    licence: { id: 1, label: 'Attribution' },
    language: { id: 'en', label: 'English' },
    privacy: { id: 1, label: 'Public' },
    nsfw: false,
    description: 'An independently produced short fantasy film by the Blender Institute following Sintel on her quest across treacherous lands.',
    isLocal: true,
    duration: 888,
    views: 24150,
    viewers: 0,
    likes: 1540,
    dislikes: 21,
    commentsEnabled: true,
    downloadEnabled: true,
    waitTranscoding: false,
    state: { id: 1, label: 'Published' },
    isLive: false,
    publishedAt: '2025-11-05T16:30:00.000Z',
    createdAt: '2025-11-05T16:30:00.000Z',
    updatedAt: nowIso,
    tags: [ 'fantasy', 'cinema', 'blender', 'short-film' ],
    thumbnailPath: svgThumb('Sintel Short Film', '#312e81', '#7c2d12'),
    previewPath: svgThumb('Sintel Short Film', '#312e81', '#7c2d12'),
    embedPath: '/videos/embed/7f1b52c1-9c9c-4e82-9e77-000000000002',
    url: 'http://localhost:3000/w/7f1b52c102',
    aspectRatio: 1.7778,
    account: ACCOUNTS[1],
    channel: CHANNELS[1],
    files: [
      {
        id: 102,
        resolution: { id: 720, label: '720p' },
        size: 129000000,
        fps: 24,
        fileUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
        fileDownloadUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4'
      }
    ],
    streamingPlaylists: [],
    trackerUrls: []
  },
  {
    id: 3,
    uuid: '7f1b52c1-9c9c-4e82-9e77-000000000003',
    shortUUID: '7f1b52c103',
    name: 'Tears of Steel — Sci-Fi VFX Breakdown',
    category: { id: 15, label: 'Science & Technology' },
    licence: { id: 1, label: 'Attribution' },
    language: { id: 'en', label: 'English' },
    privacy: { id: 1, label: 'Public' },
    nsfw: false,
    description: 'Live action meets open-source CGI compositing in Amsterdam. Created to push visual effects pipelines in open software.',
    isLocal: true,
    duration: 734,
    views: 9830,
    viewers: 0,
    likes: 640,
    dislikes: 9,
    commentsEnabled: true,
    downloadEnabled: true,
    waitTranscoding: false,
    state: { id: 1, label: 'Published' },
    isLive: false,
    publishedAt: '2025-11-10T09:15:00.000Z',
    createdAt: '2025-11-10T09:15:00.000Z',
    updatedAt: nowIso,
    tags: [ 'scifi', 'vfx', 'technology', 'federated' ],
    thumbnailPath: svgThumb('Tears of Steel', '#111827', '#1d4ed8'),
    previewPath: svgThumb('Tears of Steel', '#111827', '#1d4ed8'),
    embedPath: '/videos/embed/7f1b52c1-9c9c-4e82-9e77-000000000003',
    url: 'http://localhost:3000/w/7f1b52c103',
    aspectRatio: 1.7778,
    account: ACCOUNTS[0],
    channel: CHANNELS[0],
    files: [
      {
        id: 103,
        resolution: { id: 720, label: '720p' },
        size: 145000000,
        fps: 24,
        fileUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
        fileDownloadUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4'
      }
    ],
    streamingPlaylists: [],
    trackerUrls: []
  },
  {
    id: 4,
    uuid: '7f1b52c1-9c9c-4e82-9e77-000000000004',
    shortUUID: '7f1b52c104',
    name: 'Elephants Dream — Surrealist Experimental Reel',
    category: { id: 9, label: 'Art' },
    licence: { id: 1, label: 'Attribution' },
    language: { id: 'en', label: 'English' },
    privacy: { id: 1, label: 'Public' },
    nsfw: false,
    description: 'The world’s first open movie, exploring a surreal mechanical universe through expressive 3D animation.',
    isLocal: true,
    duration: 653,
    views: 7420,
    viewers: 0,
    likes: 410,
    dislikes: 11,
    commentsEnabled: true,
    downloadEnabled: true,
    waitTranscoding: false,
    state: { id: 1, label: 'Published' },
    isLive: false,
    publishedAt: '2025-11-15T11:45:00.000Z',
    createdAt: '2025-11-15T11:45:00.000Z',
    updatedAt: nowIso,
    tags: [ 'art', 'surreal', 'animation' ],
    thumbnailPath: svgThumb('Elephants Dream', '#3b0764', '#9d174d'),
    previewPath: svgThumb('Elephants Dream', '#3b0764', '#9d174d'),
    embedPath: '/videos/embed/7f1b52c1-9c9c-4e82-9e77-000000000004',
    url: 'http://localhost:3000/w/7f1b52c104',
    aspectRatio: 1.7778,
    account: ACCOUNTS[0],
    channel: CHANNELS[0],
    files: [
      {
        id: 104,
        resolution: { id: 720, label: '720p' },
        size: 108000000,
        fps: 24,
        fileUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        fileDownloadUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
      }
    ],
    streamingPlaylists: [],
    trackerUrls: []
  }
]

const PLAYLISTS = [
  {
    id: 1,
    uuid: '9a1b52c1-9c9c-4e82-9e77-000000000101',
    shortUUID: '9a1b52c101',
    displayName: 'Open Movies Collection',
    description: 'Essential open-licensed animated and VFX short films.',
    isLocal: true,
    videosLength: 4,
    privacy: { id: 1, label: 'Public' },
    thumbnailPath: svgThumb('Open Movies Playlist', '#1e293b', '#f1680d'),
    type: { id: 1, label: 'Regular' },
    createdAt: '2025-11-01T14:00:00.000Z',
    updatedAt: nowIso,
    ownerAccount: ACCOUNTS[0],
    videoChannel: CHANNELS[0]
  }
]

const COMMENTS_BY_VIDEO = new Map([
  [ 1, [
    {
      id: 1,
      url: 'http://localhost:3000/videos/watch/1#comment-1',
      text: 'Still one of the best open-source animated shorts ever produced!',
      threadId: 1,
      inReplyToCommentId: null,
      videoId: 1,
      createdAt: '2025-11-02T10:12:00.000Z',
      updatedAt: '2025-11-02T10:12:00.000Z',
      isDeleted: false,
      totalRepliesFromVideoAuthor: 1,
      totalReplies: 1,
      account: ACCOUNTS[0]
    }
  ] ]
])

const USERS = [
  {
    id: 1,
    username: 'root',
    email: 'root@localhost',
    emailVerified: true,
    role: { id: 0, label: 'Administrator' },
    theme: 'instance-default',
    nsfwPolicy: 'do_not_list',
    p2pEnabled: true,
    videosHistoryEnabled: true,
    autoPlayVideo: true,
    autoPlayNextVideo: true,
    autoPlayNextVideoPlaylist: true,
    videoLanguages: [],
    videoQuota: 10737418240,
    videoQuotaDaily: 1073741824,
    videoQuotaUsed: 540008374,
    videoQuotaUsedDaily: 0,
    blocked: false,
    createdAt: '2025-01-10T10:00:00.000Z',
    account: ACCOUNTS[0],
    videoChannels: [ CHANNELS[0] ],
    videoChannelCollaborations: [],
    notificationSettings: {}
  }
]

const TOKENS = new Map([
  [ 'demo-access-token', USERS[0] ]
])

const USER_SUBSCRIPTIONS = new Set([ 'open_cinema@localhost' ])
const USER_RATINGS = new Map()
let nextCommentId = 100
let nextVideoId = 10

function findVideo (idOrUuid) {
  return VIDEOS.find(v =>
    String(v.id) === String(idOrUuid) ||
    v.uuid === idOrUuid ||
    v.shortUUID === idOrUuid
  )
}

function getAuthUser (req) {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return null
  const token = header.slice(7).trim()
  return TOKENS.get(token) || null
}

function buildConfig () {
  return {
    instance: {
      name: INSTANCE_NAME,
      shortDescription: 'Open federated video streaming platform powered by PeerTube.',
      defaultClientRoute: '/videos/overview',
      isNSFW: false,
      defaultNSFWPolicy: 'do_not_list',
      serverCountry: 'Global',
      support: { text: 'Thank you for supporting independent video creators.' },
      social: { externalLink: '', mastodonLink: '', blueskyLink: '' },
      customizations: { javascript: '', css: '' },
      logo: [
        { type: 'header-square', path: '/assets/images/logo.svg', fileUrl: '/assets/images/logo.svg', width: 64, createdAt: nowIso, updatedAt: nowIso },
        { type: 'header-wide', path: '/assets/images/logo.svg', fileUrl: '/assets/images/logo.svg', width: 64, createdAt: nowIso, updatedAt: nowIso }
      ],
      avatars: [ { path: '/assets/images/logo.svg', fileUrl: '/assets/images/logo.svg', width: 64 } ],
      banners: []
    },
    client: {
      videos: {
        miniature: { preferAuthorDisplayName: false },
        resumableUpload: { maxChunkSize: 8388608 }
      },
      menu: {
        login: { redirectOnLoginToAdminIfAdmin: false, redirectOnSingleExternalAuth: false }
      },
      header: { hideInstanceName: false },
      browseVideos: { defaultSort: '-publishedAt', defaultScope: 'federated' },
      openInApp: {
        android: { intent: { enabled: false, host: '', scheme: '', fallbackUrl: '' } },
        ios: { enabled: false, host: '', fallbackUrl: '' }
      }
    },
    defaults: {
      publish: { downloadEnabled: true, commentsPolicy: 1, privacy: 1, licence: 1 },
      p2p: {
        webapp: { enabled: true },
        embed: { enabled: true }
      },
      player: {
        autoPlay: false,
        theme: 'default'
      }
    },
    theme: {
      default: 'default',
      builtIn: [
        { name: 'peertube-core-light-beige', version: '1.0.0' },
        { name: 'peertube-core-dark-brown', version: '1.0.0' }
      ],
      registered: [],
      customization: {
        primaryColor: '#F1680D'
      }
    },
    plugin: { registered: [], registeredExternalAuths: [], registeredIdAndPassAuths: [] },
    search: {
      remoteUri: { anonymous: false, users: true },
      searchIndex: { enabled: false, url: '', disableLocalSearch: false, isDefaultSearch: false }
    },
    signup: {
      allowed: true,
      allowedForCurrentIP: true,
      requiresApproval: false,
      requiresEmailVerification: false,
      minimumAge: 16
    },
    transcoding: {
      enabled: true,
      allowAdditionalExtensions: true,
      allowAudioFiles: true,
      remoteRunners: { enabled: false },
      hls: { enabled: false, splitAudioAndVideo: false },
      webVideos: { enabled: true },
      web_videos: { enabled: true },
      enabledResolutions: [ 720, 1080 ],
      availableProfiles: [ 'default' ],
      alwaysTranscodePodcastOptimizedAudio: false
    },
    live: {
      enabled: true,
      allowReplay: true,
      latencySetting: { enabled: true },
      maxDuration: -1,
      maxInstanceLives: 10,
      maxUserLives: 4,
      transcoding: { enabled: true, remoteRunners: { enabled: false }, enabledResolutions: [ 720 ] },
      rtmp: { port: 1935 },
      rtmps: { enabled: false, port: 1936 }
    },
    videoStudio: { enabled: false, remoteRunners: { enabled: false } },
    videoTranscription: { enabled: false, remoteRunners: { enabled: false } },
    storyboards: { enabled: true, remoteRunners: { enabled: false } },
    import: {
      videos: {
        concurrency: 2,
        http: { enabled: true },
        torrent: { enabled: false }
      },
      users: { enabled: false },
      videoChannelSynchronization: { enabled: false, maxPerUser: 0 }
    },
    autoBlacklist: { videos: { ofUsers: { enabled: false } } },
    avatar: { file: { size: { max: 4194304 }, extensions: [ '.png', '.jpg', '.jpeg', '.webp', '.svg' ] }, extensions: [ '.png', '.jpg', '.jpeg', '.webp', '.svg' ] },
    banner: { file: { size: { max: 4194304 }, extensions: [ '.png', '.jpg', '.jpeg', '.webp' ] } },
    video: {
      image: { extensions: [ '.png', '.jpg', '.jpeg', '.webp' ], size: { max: 4194304 } },
      file: { extensions: [ '.mp4', '.webm', '.mkv', '.mov' ], size: { max: 1073741824 } }
    },
    videoCaption: { file: { extensions: [ '.vtt', '.srt' ], size: { max: 1048576 } } },
    user: {
      videoQuota: 10737418240,
      videoQuotaDaily: 1073741824,
      history: { videos: { enabled: true } },
      defaultChannelName: 'Default Main Channel'
    },
    trending: { videos: { intervalDays: 7, algorithms: { enabled: [ 'most-viewed', 'most-liked', 'hot' ], default: 'most-viewed' } } },
    views: { videos: { watchingInterval: { anonymous: 10000, users: 10000 }, local: { enabled: true, maxAge: 3600000 } } },
    webrtc: { enabled: true, trackerUrls: [], stunServers: [ 'stun:stun.l.google.com:19302' ] },
    tracker: { enabled: true },
    followings: { instance: { autoFollowIndex: { indexUrl: '' } } },
    blocklist: { enabled: true, publicLog: { enabled: false } },
    openTelemetry: { metrics: { enabled: false, playbackStatsInterval: 10000 } },
    broadcastMessage: { enabled: false, message: '', level: 'info', dismissable: true },
    email: { enabled: false },
    contactForm: { enabled: false },
    followConstraint: { canFollowRemoteInstances: true },
    federation: { enabled: true, publicLog: false },
    homepage: { enabled: false },
    serverVersion: '7.2.0',
    serverCommit: 'aistudio',
    export: { users: { enabled: false, exportExpiration: 86400, maxUserExportSize: 0, maxUserVideoQuota: 0 } },
    videoChannels: { maxPerUser: 20 },
    userHistory: { videos: { enabled: true } },
    webadmin: { configuration: { edition: { allowed: true } } }
  }
}

// ---------------------------------------------------------------------------
// Express App
// ---------------------------------------------------------------------------

const app = express()
app.use(express.json({ limit: '5mb' }))
app.use(express.urlencoded({ extended: true }))

// Config & Server metadata
app.get('/api/v1/config', (_req, res) => res.json(buildConfig()))
app.get('/api/v1/config/about', (_req, res) => res.json({
  instance: {
    name: INSTANCE_NAME,
    shortDescription: 'Open federated video streaming platform.',
    description: 'PeerTube empowers creators and communities to host and share video without centralized lock-in.',
    terms: 'Respect creators and community guidelines.',
    codeOfConduct: 'Be respectful and constructive.',
    moderationInformation: 'Moderated by local instance administrators.',
    administrator: 'root',
    creationReason: 'Demonstrating PeerTube decentralized video streaming.',
    maintenanceLifetime: 'Ongoing',
    businessModel: 'Community supported open-source.',
    hardwareInformation: 'In-memory Express backend',
    languages: [ 'en' ],
    categories: [ 7, 9, 12, 15 ]
  }
}))
app.get('/api/v1/server/stats', (_req, res) => res.json({
  totalUsers: USERS.length,
  totalDailyActiveUsers: USERS.length,
  totalWeeklyActiveUsers: USERS.length,
  totalMonthlyActiveUsers: USERS.length,
  totalLocalVideos: VIDEOS.length,
  totalLocalVideoViews: VIDEOS.reduce((s, v) => s + v.views, 0),
  totalLocalVideoComments: 1,
  totalLocalVideoFilesSize: 540008374,
  totalLocalPlaylists: PLAYLISTS.length,
  totalVideos: VIDEOS.length,
  totalVideoComments: 1,
  totalInstanceFollowers: 12,
  totalInstanceFollowing: 5
}))
app.get('/api/v1/custom-pages/homepage/instance', (_req, res) => res.json({ content: '' }))

// Constants / enums
app.get('/api/v1/videos/categories', (_req, res) => res.json({
  1: 'Music', 2: 'Films', 3: 'Vehicles', 4: 'Sports', 5: 'Travels', 6: 'Gaming',
  7: 'Animations', 8: 'Science & Technology', 9: 'Art', 10: 'News & Politics',
  11: 'How To', 12: 'Films', 13: 'Education', 14: 'Activism', 15: 'Science & Technology'
}))
app.get('/api/v1/videos/licences', (_req, res) => res.json({
  1: 'Attribution', 2: 'Attribution - Share Alike', 3: 'Attribution - No Derivatives',
  4: 'Attribution - Non Commercial', 7: 'Public Domain Dedication'
}))
app.get('/api/v1/videos/languages', (_req, res) => res.json({
  en: 'English', fr: 'Français', es: 'Español', de: 'Deutsch', ja: '日本語'
}))
app.get('/api/v1/videos/privacies', (_req, res) => res.json({
  1: 'Public', 2: 'Unlisted', 3: 'Private', 4: 'Internal', 5: 'Password protected'
}))
app.get('/api/v1/video-playlists/privacies', (_req, res) => res.json({
  1: 'Public', 2: 'Unlisted', 3: 'Private'
}))

// Auth & Users
app.get('/api/v1/oauth-clients/local', (_req, res) => res.json({
  client_id: 'peertube-local-client',
  client_secret: 'peertube-local-secret'
}))

app.post('/api/v1/users/token', (req, res) => {
  const { username, grant_type } = req.body || {}
  if (grant_type === 'refresh_token') {
    return res.json({
      token_type: 'Bearer',
      access_token: 'demo-access-token',
      refresh_token: 'demo-refresh-token',
      expires_in: 86400,
      refresh_token_expires_in: 1209600
    })
  }
  const user = USERS.find(u => u.username === username || u.email === username) || USERS[0]
  TOKENS.set('demo-access-token', user)
  return res.json({
    token_type: 'Bearer',
    access_token: 'demo-access-token',
    refresh_token: 'demo-refresh-token',
    expires_in: 86400,
    refresh_token_expires_in: 1209600
  })
})

app.post('/api/v1/users/revoke-token', (_req, res) => res.status(200).json({}))

app.post('/api/v1/users/register', (req, res) => {
  const { username, email, displayName, channel } = req.body || {}
  const id = USERS.length + 1
  const acc = {
    id: ACCOUNTS.length + 1,
    name: username || `user${id}`,
    displayName: displayName || username || `User ${id}`,
    host: 'localhost',
    hostRedundancyAllowed: true,
    followingCount: 0,
    followersCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    url: `http://localhost:3000/a/${username}`,
    avatars: []
  }
  ACCOUNTS.push(acc)
  const ch = channel?.name ? {
    id: CHANNELS.length + 1,
    name: channel.name,
    displayName: channel.displayName || channel.name,
    host: 'localhost',
    hostRedundancyAllowed: true,
    followingCount: 0,
    followersCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ownerAccount: acc,
    avatars: [],
    banners: []
  } : null
  if (ch) CHANNELS.push(ch)
  const user = {
    ...USERS[0],
    id,
    username: acc.name,
    email: email || `${acc.name}@localhost`,
    role: { id: 2, label: 'User' },
    account: acc,
    videoChannels: ch ? [ ch ] : []
  }
  USERS.push(user)
  TOKENS.set('demo-access-token', user)
  res.status(200).json({ state: { id: 2, label: 'Accepted' } })
})

app.get('/api/v1/users/me', (req, res) => {
  const user = getAuthUser(req)
  if (!user) return res.status(401).json({ error: 'Unauthorized' })
  res.json(user)
})

app.put('/api/v1/users/me', (req, res) => {
  const user = getAuthUser(req) || USERS[0]
  Object.assign(user, req.body || {})
  res.status(204).end()
})

app.get('/api/v1/users/me/videos/quota-used', (_req, res) => res.json({
  videoQuotaUsed: USERS[0].videoQuotaUsed,
  videoQuotaUsedDaily: 0
}))

app.get('/api/v1/users/me/notifications', (_req, res) => res.json({ total: 0, data: [] }))
app.post('/api/v1/users/me/notifications/read', (_req, res) => res.status(204).end())
app.post('/api/v1/users/me/notifications/read-all', (_req, res) => res.status(204).end())
app.get('/api/v1/users/me/history/videos', (_req, res) => res.json({ total: VIDEOS.slice(0, 2).length, data: VIDEOS.slice(0, 2) }))
app.get('/api/v1/users/me/videos', (_req, res) => res.json({ total: VIDEOS.length, data: VIDEOS }))
app.get('/api/v1/users/me/videos/imports', (_req, res) => res.json({ total: 0, data: [] }))
app.get('/api/v1/users/me/abuses', (_req, res) => res.json({ total: 0, data: [] }))
app.get('/api/v1/users/me/video-playlists/videos-exist', (_req, res) => res.json({}))

app.get('/api/v1/users/me/subscriptions', (_req, res) => {
  const data = CHANNELS.filter(c => USER_SUBSCRIPTIONS.has(`${c.name}@${c.host}`))
  res.json({ total: data.length, data })
})
app.get('/api/v1/users/me/subscriptions/videos', (_req, res) => res.json({ total: VIDEOS.length, data: VIDEOS }))
app.get('/api/v1/users/me/subscriptions/exist', (req, res) => {
  const uris = Array.isArray(req.query.uris) ? req.query.uris : (req.query.uris ? [ req.query.uris ] : [])
  const out = {}
  for (const u of uris) out[u] = USER_SUBSCRIPTIONS.has(String(u))
  res.json(out)
})
app.post('/api/v1/users/me/subscriptions', (req, res) => {
  if (req.body?.uri) USER_SUBSCRIPTIONS.add(req.body.uri)
  res.status(204).end()
})
app.delete('/api/v1/users/me/subscriptions/:uri', (req, res) => {
  USER_SUBSCRIPTIONS.delete(req.params.uri)
  res.status(204).end()
})

app.get('/api/v1/users/me/videos/:videoId/rating', (req, res) => {
  const v = findVideo(req.params.videoId)
  const rating = v ? (USER_RATINGS.get(v.id) || 'none') : 'none'
  res.json({ videoId: v?.id || Number(req.params.videoId), rating })
})

// Videos & Discovery
const buildOverviewPayload = (req, res) => {
  const page = Number(req.query.page || 1)
  if (page > 1) {
    return res.json({ categories: [], channels: [], tags: [] })
  }
  res.json({
    categories: [
      { category: { id: 7, label: 'Animations' }, videos: [ VIDEOS[0], VIDEOS[3] ] },
      { category: { id: 12, label: 'Films' }, videos: [ VIDEOS[1], VIDEOS[2] ] }
    ],
    channels: CHANNELS.map(ch => ({
      channel: ch,
      videos: VIDEOS.filter(v => v.channel.id === ch.id)
    })),
    tags: [
      { tag: 'blender', videos: [ VIDEOS[0], VIDEOS[1] ] },
      { tag: 'scifi', videos: [ VIDEOS[2] ] }
    ]
  })
}
app.get('/api/v1/overviews/videos', buildOverviewPayload)
app.get('/api/v1/videos/overview', buildOverviewPayload)

app.get('/api/v1/videos/:id/description', (req, res) => {
  const video = findVideo(req.params.id)
  if (!video) return res.status(404).json({ error: 'Video not found' })
  res.json({ description: video.description || '' })
})

app.get('/api/v1/videos', (req, res) => {
  let list = [ ...VIDEOS ]
  const sort = String(req.query.sort || '-publishedAt')
  if (sort.includes('views')) list.sort((a, b) => b.views - a.views)
  else if (sort.includes('likes')) list.sort((a, b) => b.likes - a.likes)
  else list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

  const start = Number(req.query.start || 0)
  const count = Number(req.query.count || 20)
  res.json({ total: list.length, data: list.slice(start, start + count) })
})

app.get('/api/v1/videos/:id', (req, res) => {
  const video = findVideo(req.params.id)
  if (!video) return res.status(404).json({ error: 'Video not found' })
  res.json(video)
})

app.post('/api/v1/videos/:id/views', (req, res) => {
  const video = findVideo(req.params.id)
  if (video) video.views++
  res.status(204).end()
})

app.put('/api/v1/videos/:id/rate', (req, res) => {
  const video = findVideo(req.params.id)
  if (!video) return res.status(404).json({ error: 'Video not found' })
  const rating = req.body?.rating || 'none'
  const prev = USER_RATINGS.get(video.id) || 'none'
  if (prev === 'like') video.likes = Math.max(0, video.likes - 1)
  if (prev === 'dislike') video.dislikes = Math.max(0, video.dislikes - 1)
  if (rating === 'like') video.likes++
  if (rating === 'dislike') video.dislikes++
  USER_RATINGS.set(video.id, rating)
  res.status(204).end()
})

app.get('/api/v1/videos/:id/captions', (_req, res) => res.json({ total: 0, data: [] }))
app.get('/api/v1/videos/:id/chapters', (_req, res) => res.json({ chapters: [] }))
app.get('/api/v1/videos/:id/storyboards', (_req, res) => res.json({ storyboards: [] }))

app.get('/api/v1/videos/:id/comment-threads', (req, res) => {
  const video = findVideo(req.params.id)
  const list = video ? (COMMENTS_BY_VIDEO.get(video.id) || []) : []
  res.json({ total: list.length, totalNotDeletedComments: list.length, data: list })
})

app.post('/api/v1/videos/:id/comment-threads', (req, res) => {
  const video = findVideo(req.params.id)
  if (!video) return res.status(404).json({ error: 'Video not found' })
  const user = getAuthUser(req) || USERS[0]
  const id = nextCommentId++
  const comment = {
    id,
    url: `http://localhost:3000/w/${video.shortUUID}#comment-${id}`,
    text: String(req.body?.text || ''),
    threadId: id,
    inReplyToCommentId: null,
    videoId: video.id,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isDeleted: false,
    totalRepliesFromVideoAuthor: 0,
    totalReplies: 0,
    account: user.account
  }
  const existing = COMMENTS_BY_VIDEO.get(video.id) || []
  existing.unshift(comment)
  COMMENTS_BY_VIDEO.set(video.id, existing)
  res.json({ comment })
})

app.get('/api/v1/videos/:id/comment-threads/:threadId', (req, res) => {
  const video = findVideo(req.params.id)
  const list = video ? (COMMENTS_BY_VIDEO.get(video.id) || []) : []
  const comment = list.find(c => String(c.id) === String(req.params.threadId))
  res.json({ comment: comment || { id: Number(req.params.threadId), text: '', children: [] }, children: [] })
})

// Search
app.get('/api/v1/search/videos', (req, res) => {
  const q = String(req.query.search || '').toLowerCase()
  const filtered = q
    ? VIDEOS.filter(v =>
      v.name.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q) ||
      v.tags.some(t => t.toLowerCase().includes(q))
    )
    : VIDEOS
  res.json({ total: filtered.length, data: filtered })
})

app.get('/api/v1/search/video-channels', (req, res) => {
  const q = String(req.query.search || '').toLowerCase()
  const filtered = q ? CHANNELS.filter(c => c.displayName.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)) : CHANNELS
  res.json({ total: filtered.length, data: filtered })
})

app.get('/api/v1/search/video-playlists', (req, res) => {
  const q = String(req.query.search || '').toLowerCase()
  const filtered = q ? PLAYLISTS.filter(p => p.displayName.toLowerCase().includes(q)) : PLAYLISTS
  res.json({ total: filtered.length, data: filtered })
})

// Channels & Accounts
app.get('/api/v1/video-channels/:name', (req, res) => {
  const raw = req.params.name.split('@')[0]
  const ch = CHANNELS.find(c => c.name === raw) || CHANNELS[0]
  res.json(ch)
})

app.get('/api/v1/video-channels/:name/videos', (req, res) => {
  const raw = req.params.name.split('@')[0]
  const list = VIDEOS.filter(v => v.channel.name === raw)
  res.json({ total: list.length, data: list })
})

app.get('/api/v1/video-channels/:name/video-playlists', (req, res) => {
  const raw = req.params.name.split('@')[0]
  const list = PLAYLISTS.filter(p => p.videoChannel?.name === raw)
  res.json({ total: list.length, data: list })
})

app.get('/api/v1/accounts/:name', (req, res) => {
  const raw = req.params.name.split('@')[0]
  const acc = ACCOUNTS.find(a => a.name === raw) || ACCOUNTS[0]
  res.json(acc)
})

app.get('/api/v1/accounts/:name/videos', (req, res) => {
  const raw = req.params.name.split('@')[0]
  const list = VIDEOS.filter(v => v.account.name === raw)
  res.json({ total: list.length, data: list })
})

app.get('/api/v1/accounts/:name/video-channels', (req, res) => {
  const raw = req.params.name.split('@')[0]
  const list = CHANNELS.filter(c => c.ownerAccount?.name === raw)
  res.json({ total: list.length, data: list })
})

app.get('/api/v1/accounts/:name/video-playlists', (req, res) => {
  res.json({ total: PLAYLISTS.length, data: PLAYLISTS })
})

// Playlists
app.get('/api/v1/video-playlists/:id', (req, res) => {
  const p = PLAYLISTS.find(item =>
    String(item.id) === String(req.params.id) ||
    item.uuid === req.params.id ||
    item.shortUUID === req.params.id
  ) || PLAYLISTS[0]
  res.json(p)
})

app.get('/api/v1/video-playlists/:id/videos', (_req, res) => {
  const elements = VIDEOS.map((video, idx) => ({
    id: idx + 1,
    position: idx + 1,
    startTimestamp: null,
    stopTimestamp: null,
    type: 1,
    video
  }))
  res.json({ total: elements.length, data: elements })
})

// Moderation / Blocklist
app.get('/api/v1/blocklist/status', (_req, res) => res.json({ accounts: {}, hosts: {} }))
app.get('/api/v1/server/followers', (_req, res) => res.json({ total: 0, data: [] }))
app.get('/api/v1/server/following', (_req, res) => res.json({ total: 0, data: [] }))

// Video upload / import placeholder
app.post('/api/v1/videos/upload', (req, res) => {
  const id = nextVideoId++
  res.json({
    video: {
      id,
      uuid: `7f1b52c1-9c9c-4e82-9e77-0000000000${id}`,
      shortUUID: `7f1b52c10${id}`
    }
  })
})

// Catch-all for unknown /api routes
app.all(/^\/api\/.*/, (_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Serve static Angular build
app.use('/client/assets', express.static(path.join(DIST_DIR, 'assets')))
app.use(express.static(DIST_DIR, { index: false }))

app.all(/.*/, (_req, res) => {
  const indexPath = path.join(DIST_DIR, 'index.html')
  if (fs.existsSync(indexPath)) {
    return res.sendFile(indexPath)
  }
  res.status(503).send('Client build not found. Run npm run build first.')
})

app.listen(PORT, HOST, () => {
  console.log(`PeerTube server listening on http://${HOST}:${PORT}`)
})
