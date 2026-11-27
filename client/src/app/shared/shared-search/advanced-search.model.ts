import { Params } from '@angular/router'
import { SearchTargetType, VideoFilter } from '@peertube/peertube-models'

export class AdvancedSearch {
  searchTarget?: SearchTargetType
  sort?: string
  nsfw?: 'true' | 'false' | 'both'
  isLive?: boolean
  filter?: VideoFilter
  categoryOneOf?: number[]
  licenceOneOf?: number[]
  languageOneOf?: string[]
  tagsOneOf?: string[]
  tagsAllOf?: string[]
  host?: string
  startDate?: string
  endDate?: string
  originallyPublishedStartDate?: string
  originallyPublishedEndDate?: string
  durationMin?: number
  durationMax?: number
  uuids?: string[]
  excludeAlreadyWatched?: boolean
  resultType?: 'videos' | 'channels' | 'playlists'

  constructor (params?: Params) {
    if (params) this.loadFromUrlObject(params)
  }

  reset () {
    this.sort = undefined
    this.nsfw = undefined
    this.isLive = undefined
    this.filter = undefined
    this.categoryOneOf = undefined
    this.licenceOneOf = undefined
    this.languageOneOf = undefined
    this.tagsOneOf = undefined
    this.tagsAllOf = undefined
    this.host = undefined
    this.startDate = undefined
    this.endDate = undefined
    this.originallyPublishedStartDate = undefined
    this.originallyPublishedEndDate = undefined
    this.durationMin = undefined
    this.durationMax = undefined
    this.uuids = undefined
    this.excludeAlreadyWatched = undefined
    this.resultType = undefined
  }

  containsValues (): boolean {
    return this.size() > 0 || Boolean(this.resultType)
  }

  size (): number {
    let count = 0
    const keys: (keyof AdvancedSearch)[] = [
      'nsfw', 'isLive', 'categoryOneOf', 'licenceOneOf', 'languageOneOf',
      'tagsOneOf', 'tagsAllOf', 'host', 'startDate', 'endDate',
      'originallyPublishedStartDate', 'originallyPublishedEndDate', 'durationMin', 'durationMax'
    ]
    for (const k of keys) {
      const val = this[k]
      if (val !== undefined && val !== null && (!Array.isArray(val) || val.length > 0)) count++
    }
    return count
  }

  loadFromUrlObject (params: Params) {
    if (params.searchTarget) this.searchTarget = params.searchTarget
    if (params.sort) this.sort = params.sort
    if (params.nsfw) this.nsfw = params.nsfw
    if (params.isLive !== undefined) this.isLive = params.isLive === 'true' || params.isLive === true
    if (params.host) this.host = params.host
    if (params.startDate) this.startDate = params.startDate
    if (params.endDate) this.endDate = params.endDate
    if (params.originallyPublishedStartDate) this.originallyPublishedStartDate = params.originallyPublishedStartDate
    if (params.originallyPublishedEndDate) this.originallyPublishedEndDate = params.originallyPublishedEndDate
    if (params.durationMin) this.durationMin = Number(params.durationMin)
    if (params.durationMax) this.durationMax = Number(params.durationMax)
    if (params.categoryOneOf) this.categoryOneOf = Array.isArray(params.categoryOneOf) ? params.categoryOneOf.map(Number) : [ Number(params.categoryOneOf) ]
    if (params.licenceOneOf) this.licenceOneOf = Array.isArray(params.licenceOneOf) ? params.licenceOneOf.map(Number) : [ Number(params.licenceOneOf) ]
    if (params.languageOneOf) this.languageOneOf = Array.isArray(params.languageOneOf) ? params.languageOneOf : [ params.languageOneOf ]
    if (params.tagsOneOf) this.tagsOneOf = Array.isArray(params.tagsOneOf) ? params.tagsOneOf : [ params.tagsOneOf ]
    if (params.tagsAllOf) this.tagsAllOf = Array.isArray(params.tagsAllOf) ? params.tagsAllOf : [ params.tagsAllOf ]
    if (params.resultType) this.resultType = params.resultType
  }

  toUrlObject (): Params {
    const out: Params = {}
    if (this.searchTarget) out.searchTarget = this.searchTarget
    if (this.sort) out.sort = this.sort
    if (this.nsfw) out.nsfw = this.nsfw
    if (this.isLive !== undefined) out.isLive = this.isLive
    if (this.host) out.host = this.host
    if (this.startDate) out.startDate = this.startDate
    if (this.endDate) out.endDate = this.endDate
    if (this.originallyPublishedStartDate) out.originallyPublishedStartDate = this.originallyPublishedStartDate
    if (this.originallyPublishedEndDate) out.originallyPublishedEndDate = this.originallyPublishedEndDate
    if (this.durationMin !== undefined) out.durationMin = this.durationMin
    if (this.durationMax !== undefined) out.durationMax = this.durationMax
    if (this.categoryOneOf?.length) out.categoryOneOf = this.categoryOneOf
    if (this.licenceOneOf?.length) out.licenceOneOf = this.licenceOneOf
    if (this.languageOneOf?.length) out.languageOneOf = this.languageOneOf
    if (this.tagsOneOf?.length) out.tagsOneOf = this.tagsOneOf
    if (this.tagsAllOf?.length) out.tagsAllOf = this.tagsAllOf
    if (this.resultType) out.resultType = this.resultType
    return out
  }
}
