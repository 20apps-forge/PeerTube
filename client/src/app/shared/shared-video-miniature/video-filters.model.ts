import { VideoSortField } from '@peertube/peertube-models'

export type VideoFilterScope = 'local' | 'federated'

export class VideoFilters {
  sort: VideoSortField = '-publishedAt'
  scope?: VideoFilterScope
  isLocal?: boolean
  nsfw?: 'true' | 'false' | 'both'
  categoryOneOf?: number[]
  licenceOneOf?: number[]
  languageOneOf?: string[]
  tagsOneOf?: string[]
  isLive?: boolean
  filter?: 'all' | 'all-local' | 'vod' | 'live'

  constructor (sort: VideoSortField = '-publishedAt', scope?: VideoFilterScope) {
    this.sort = sort
    this.scope = scope
    this.isLocal = scope === 'local' ? true : undefined
  }

  toVideosAPIObject () {
    return {
      sort: this.sort,
      isLocal: this.scope === 'local' ? true : this.isLocal,
      nsfw: this.nsfw,
      categoryOneOf: this.categoryOneOf,
      licenceOneOf: this.licenceOneOf,
      languageOneOf: this.languageOneOf,
      tagsOneOf: this.tagsOneOf,
      isLive: this.isLive,
      filter: this.filter
    }
  }
}
