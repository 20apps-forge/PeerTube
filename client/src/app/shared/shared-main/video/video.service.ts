import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor, RestService } from '@app/core'
import {
  ConstantLabel,
  ResultList,
  Storyboard,
  UserVideoRateType,
  Video as VideoServerModel,
  VideoDetails as VideoDetailsServerModel,
  VideoPrivacy,
  VideoPrivacyType,
  VideoSource
} from '@peertube/peertube-models'
import { forkJoin, Observable, of } from 'rxjs'
import { catchError, map, switchMap } from 'rxjs/operators'
import { environment } from '../../../../environments/environment'
import { VideoDetails } from './video-details.model'
import { Video } from './video.model'

export type VideoListParams = any

@Injectable({ providedIn: 'root' })
export class VideoService {
  private http = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  static BASE_VIDEO_URL = environment.apiUrl + '/api/v1/videos/'

  private readonly privacyDescriptions: Record<number, string> = {
    [VideoPrivacy.PUBLIC]: 'Visible to everyone',
    [VideoPrivacy.UNLISTED]: 'Anyone with the link can view',
    [VideoPrivacy.PRIVATE]: 'Only you can view',
    [VideoPrivacy.INTERNAL]: 'Only logged-in users can view',
    [VideoPrivacy.PASSWORD_PROTECTED]: 'Requires password'
  }

  private readonly defaultLicenceLabels: { id: number; label: string; description?: string }[] = [
    { id: 1, label: 'Attribution' },
    { id: 2, label: 'Attribution - Share Alike' },
    { id: 3, label: 'Attribution - No Derivatives' },
    { id: 4, label: 'Attribution - Non Commercial' },
    { id: 5, label: 'Attribution - Non Commercial - Share Alike' },
    { id: 6, label: 'Attribution - Non Commercial - No Derivatives' },
    { id: 7, label: 'Public Domain Dedication' }
  ]

  explainedLicenceLabels (licences?: ConstantLabel<number>[]): { id: number; label: string; description?: string }[] {
    if (!licences || licences.length === 0) return this.defaultLicenceLabels
    return licences.map(l => ({
      id: l.id,
      label: l.label,
      description: l.description || ''
    }))
  }

  explainedPrivacyLabels (privacies: ConstantLabel<VideoPrivacyType>[]): {
    videoPrivacies: { id: VideoPrivacyType; label: string; description?: string }[]
  } {
    const list = (privacies && privacies.length > 0)
      ? privacies
      : [
        { id: VideoPrivacy.PUBLIC, label: 'Public' },
        { id: VideoPrivacy.UNLISTED, label: 'Unlisted' },
        { id: VideoPrivacy.PRIVATE, label: 'Private' },
        { id: VideoPrivacy.INTERNAL, label: 'Internal' },
        { id: VideoPrivacy.PASSWORD_PROTECTED, label: 'Password protected' }
      ]

    return {
      videoPrivacies: list.map(p => ({
        id: p.id,
        label: p.label,
        description: p.description || this.privacyDescriptions[p.id] || ''
      }))
    }
  }

  buildVideoListParams (options: any = {}): HttpParams {
    let params = this.restService.addRestGetParams(
      new HttpParams(),
      options.videoPagination ? this.restService.componentToRestPagination(options.videoPagination) : options.pagination,
      options.sort
    )
    if (options.isLocal !== undefined) params = params.set('isLocal', String(options.isLocal))
    if (options.categoryOneOf) params = this.restService.addArrayParams(params, 'categoryOneOf', options.categoryOneOf)
    if (options.tagsOneOf) params = this.restService.addArrayParams(params, 'tagsOneOf', options.tagsOneOf)
    if (options.search) params = params.set('search', options.search)
    return params
  }

  nsfwPolicyToParam (policy: any): string {
    return policy || 'do_not_list'
  }

  extractVideos (res: ResultList<VideoServerModel>): Observable<{ total: number; data: Video[] }> {
    return of({ total: res.total, data: (res.data || []).map(v => new Video(v)) })
  }

  listVideos (options: any = {}) {
    const params = this.buildVideoListParams(options)
    return this.http.get<ResultList<VideoServerModel>>(VideoService.BASE_VIDEO_URL, { params })
      .pipe(
        switchMap(res => this.extractVideos(res)),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  getVideo (options: string | number | { videoId: string | number; videoPassword?: string }): Observable<VideoDetails> {
    const id = typeof options === 'object' ? options.videoId : options
    return this.http.get<VideoDetailsServerModel>(VideoService.BASE_VIDEO_URL + encodeURIComponent(String(id)))
      .pipe(
        map(v => new VideoDetails(v)),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  getVideoChannelVideos (channelName: string, options: any = {}) {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.http.get<ResultList<VideoServerModel>>(
      `${environment.apiUrl}/api/v1/video-channels/${encodeURIComponent(channelName)}/videos`,
      { params }
    ).pipe(
      switchMap(res => this.extractVideos(res)),
      catchError(err => this.restExtractor.handleError(err))
    )
  }

  listChannelVideos (options: any = {}) {
    const channelName = typeof options === 'string' ? options : options?.channelName || options?.videoChannel?.nameWithHost || 'root_channel'
    return this.getVideoChannelVideos(channelName, options)
  }

  getAccountVideos (accountName: string, options: any = {}) {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.http.get<ResultList<VideoServerModel>>(
      `${environment.apiUrl}/api/v1/accounts/${encodeURIComponent(accountName)}/videos`,
      { params }
    ).pipe(
      switchMap(res => this.extractVideos(res)),
      catchError(err => this.restExtractor.handleError(err))
    )
  }

  listAccountVideos (options: any = {}) {
    const accountName = typeof options === 'string' ? options : options?.accountName || options?.account?.name || 'root'
    return this.getAccountVideos(accountName, options)
  }

  getMyVideos (options: any = {}) {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.http.get<ResultList<VideoServerModel>>(environment.apiUrl + '/api/v1/users/me/videos', { params })
      .pipe(
        switchMap(res => this.extractVideos(res)),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  listMyVideos (options: any = {}) {
    return this.getMyVideos(options)
  }

  getSubscriptionsVideos (options: any = {}) {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.http.get<ResultList<VideoServerModel>>(environment.apiUrl + '/api/v1/users/me/subscriptions/videos', { params })
      .pipe(
        switchMap(res => this.extractVideos(res)),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  getMostPrivatePrivacy (privacies: (ConstantLabel<VideoPrivacyType> | VideoPrivacyType)[]): VideoPrivacyType {
    const ids = privacies.map(p => (typeof p === 'object' ? p.id : p))
    if (ids.includes(VideoPrivacy.PRIVATE)) return VideoPrivacy.PRIVATE
    if (ids.includes(VideoPrivacy.INTERNAL)) return VideoPrivacy.INTERNAL
    if (ids.includes(VideoPrivacy.PASSWORD_PROTECTED)) return VideoPrivacy.PASSWORD_PROTECTED
    if (ids.includes(VideoPrivacy.UNLISTED)) return VideoPrivacy.UNLISTED
    return VideoPrivacy.PUBLIC
  }

  rateVideo (videoId: number | string, rating: UserVideoRateType) {
    return this.http.put(`${VideoService.BASE_VIDEO_URL}${videoId}/rate`, { rating })
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  setVideoLike (videoId: number | string) {
    return this.rateVideo(videoId, 'like')
  }

  setVideoDislike (videoId: number | string) {
    return this.rateVideo(videoId, 'dislike')
  }

  unsetVideoLike (videoId: number | string) {
    return this.rateVideo(videoId, 'none')
  }

  getUserRating (videoId: number | string) {
    return this.http.get<{ videoId: number; rating: UserVideoRateType }>(`${environment.apiUrl}/api/v1/users/me/videos/${videoId}/rating`)
      .pipe(catchError(() => of({ videoId: Number(videoId), rating: 'none' as UserVideoRateType })))
  }

  getUserVideoRating (videoId: number | string) {
    return this.getUserRating(videoId)
  }

  updateVideo (videoId: number | string, data: any) {
    return this.http.put(`${VideoService.BASE_VIDEO_URL}${videoId}`, data)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  removeVideo (videoId: number | string | (number | string)[]) {
    const ids = Array.isArray(videoId) ? videoId : [ videoId ]
    if (ids.length === 0) return of([])
    return forkJoin(ids.map(id => this.http.delete(`${VideoService.BASE_VIDEO_URL}${id}`)))
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  removeFile (_videoId: number | string, _fileId: number, _type?: string) {
    return of({})
  }

  removeSourceFile (_videoId: number | string) {
    return of({})
  }

  removeVideoFiles (_videoId: number | string | (number | string)[], _type?: string) {
    return of({})
  }

  runTranscoding (_body: any) {
    return of({})
  }

  reportView (videoId: number | string, currentTime = 0) {
    return this.http.post(`${VideoService.BASE_VIDEO_URL}${videoId}/views`, { currentTime })
      .pipe(catchError(() => of({})))
  }

  getVideoViewUrl (video: string | { id: number | string; uuid?: string }): string {
    const id = typeof video === 'string' ? video : (video.id || video.uuid)
    return `${VideoService.BASE_VIDEO_URL}${id}/views`
  }

  getVideoSource (_videoId: number | string): Observable<VideoSource> {
    return of({ resolution: { id: 720, label: '720p' }, inputFilename: 'video.mp4' })
  }

  getSource (videoId: number | string): Observable<VideoSource> {
    return this.getVideoSource(videoId)
  }

  getVideoStoryboards (_videoId: number | string, _videoPassword?: string): Observable<Storyboard[]> {
    return of([])
  }

  getStoryboards (videoId: number | string, videoPassword?: string): Observable<Storyboard[]> {
    return this.getVideoStoryboards(videoId, videoPassword)
  }

  getVideoFeedUrls (sort?: string, isLocal?: boolean) {
    return [ { format: 'rss', label: 'RSS', url: `/feeds/videos.xml?sort=${sort || '-publishedAt'}&isLocal=${isLocal ?? ''}` } ]
  }

  getVideoSubscriptionFeedUrls (accountId: number | string, token?: string) {
    return [ { format: 'rss', label: 'RSS', url: `/feeds/videos.xml?accountId=${accountId}&token=${token || ''}` } ]
  }

  getAccountFeedUrls (accountId: number | string) {
    return [ { format: 'rss', label: 'RSS', url: `/feeds/videos.xml?accountId=${accountId}` } ]
  }

  getVideoChannelFeedUrls (channelId: number | string) {
    return [ { format: 'rss', label: 'RSS', url: `/feeds/videos.xml?videoChannelId=${channelId}` } ]
  }

  static extractVideo (data: any): Video {
    return new Video(data)
  }
}
