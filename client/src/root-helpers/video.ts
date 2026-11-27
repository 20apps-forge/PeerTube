import { Video, VideoPrivacy } from '@peertube/peertube-models'

export function isP2PEnabled (video: Video, serverConfig: any, userP2PEnabled?: boolean): boolean {
  if (!video) return false
  if (userP2PEnabled === false) return false
  return serverConfig?.defaults?.p2p?.webapp?.enabled === true
}

export function videoRequiresFileToken (video: Video): boolean {
  if (!video?.privacy) return false
  return video.privacy.id === VideoPrivacy.PRIVATE ||
    video.privacy.id === VideoPrivacy.INTERNAL ||
    video.privacy.id === VideoPrivacy.PASSWORD_PROTECTED
}

export function videoRequiresUserAuth (video: Video, _videoPassword?: string): boolean {
  if (!video?.privacy) return false
  if (_videoPassword && video.privacy.id === VideoPrivacy.PASSWORD_PROTECTED) return false
  return video.privacy.id === VideoPrivacy.PRIVATE ||
    video.privacy.id === VideoPrivacy.INTERNAL
}

export function buildVideoOrPlaylistEmbed (options: {
  embedUrl: string
  embedTitle?: string
  title?: string
  responsive?: boolean
  aspectRatio?: number
}): string {
  const title = options.embedTitle || options.title || 'PeerTube Video'
  if (options.responsive) {
    return `<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;"><iframe title="${title}" src="${options.embedUrl}" frameborder="0" allowfullscreen sandbox="allow-same-origin allow-scripts allow-popups" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe></div>`
  }
  return `<iframe title="${title}" width="560" height="315" src="${options.embedUrl}" frameborder="0" allowfullscreen sandbox="allow-same-origin allow-scripts allow-popups"></iframe>`
}
