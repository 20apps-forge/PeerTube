import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { RestExtractor, RestService } from '@app/core'
import { ResultList, VideoChannel as VideoChannelServerModel, VideoChannelCreate, VideoChannelUpdate } from '@peertube/peertube-models'
import { Observable, of, Subject } from 'rxjs'
import { catchError, map, tap } from 'rxjs/operators'
import { environment } from '../../../../environments/environment'
import { VideoChannel } from './video-channel.model'

@Injectable({ providedIn: 'root' })
export class VideoChannelService {
  private http = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  static BASE_VIDEO_CHANNEL_URL = environment.apiUrl + '/api/v1/video-channels/'

  videoChannelLoaded = new Subject<VideoChannel>()

  getVideoChannel (name: string) {
    return this.http.get<VideoChannelServerModel>(VideoChannelService.BASE_VIDEO_CHANNEL_URL + encodeURIComponent(name))
      .pipe(
        map(res => new VideoChannel(res)),
        tap(ch => this.videoChannelLoaded.next(ch)),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  get (name: string) {
    return this.getVideoChannel(name)
  }

  listMyVideoChannels (options: any = {}) {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.http.get<ResultList<VideoChannelServerModel>>(environment.apiUrl + '/api/v1/users/me/video-channels', { params })
      .pipe(
        map(res => ({ total: res.total, data: (res.data || []).map(c => new VideoChannel(c)) })),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  listAccountVideoChannels (accountName: string, options: any = {}) {
    const params = this.restService.addRestGetParams(new HttpParams(), options.pagination, options.sort)
    return this.http.get<ResultList<VideoChannelServerModel>>(`${environment.apiUrl}/api/v1/accounts/${encodeURIComponent(accountName)}/video-channels`, { params })
      .pipe(
        map(res => ({ total: res.total, data: (res.data || []).map(c => new VideoChannel(c)) })),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  listAccountChannels (options: any = {}) {
    const name = typeof options === 'string' ? options : options?.account?.name || options?.accountName || 'root'
    return this.listAccountVideoChannels(name, options)
  }

  createVideoChannel (data: VideoChannelCreate) {
    return this.http.post(VideoChannelService.BASE_VIDEO_CHANNEL_URL, data)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  create (data: VideoChannelCreate) {
    return this.createVideoChannel(data)
  }

  updateVideoChannel (name: string, data: VideoChannelUpdate | FormData) {
    return this.http.put(VideoChannelService.BASE_VIDEO_CHANNEL_URL + encodeURIComponent(name), data)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  update (name: string, data: VideoChannelUpdate | FormData) {
    return this.updateVideoChannel(name, data)
  }

  removeVideoChannel (name: string) {
    return this.http.delete(VideoChannelService.BASE_VIDEO_CHANNEL_URL + encodeURIComponent(name))
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  removeWithConfirmation (channel: Partial<VideoChannel> | string): Observable<{ removed: boolean }> {
    const name = typeof channel === 'string' ? channel : (channel.nameWithHost || channel.name || '')
    return this.removeVideoChannel(name).pipe(
      map(() => ({ removed: true })),
      catchError(() => of({ removed: false }))
    )
  }

  changeVideoChannelImage (name: string, type: 'avatar' | 'banner', formData: FormData): Observable<VideoChannel> {
    return this.http.post<any>(`${VideoChannelService.BASE_VIDEO_CHANNEL_URL}${encodeURIComponent(name)}/${type}/pick`, formData)
      .pipe(
        map(res => new VideoChannel(res?.videoChannel || res || { name })),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  changeImage (name: string, formDataOrType: FormData | 'avatar' | 'banner', typeOrFormData: 'avatar' | 'banner' | FormData): Observable<VideoChannel> {
    const type = typeof formDataOrType === 'string' ? formDataOrType : typeOrFormData as 'avatar' | 'banner'
    const formData = typeof formDataOrType === 'string' ? typeOrFormData as FormData : formDataOrType
    return this.changeVideoChannelImage(name, type, formData)
  }

  deleteVideoChannelImage (name: string, type: 'avatar' | 'banner') {
    return this.http.delete(`${VideoChannelService.BASE_VIDEO_CHANNEL_URL}${encodeURIComponent(name)}/${type}`)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  deleteImage (name: string, type: 'avatar' | 'banner') {
    return this.deleteVideoChannelImage(name, type)
  }

  getVideoChannelStats (_name: string, _days?: number) {
    return of({ totalViews: 0, totalSubscribers: 0, viewsPerDay: [] })
  }

  listActivities (_nameOrOpts: string | { name?: string; channelName?: string; [k: string]: any }, _options?: any) {
    return of({ total: 0, data: [] })
  }

  listCollaborators (_name: string) {
    return of({ total: 0, data: [] })
  }

  inviteCollaborator (_channelName: string, _username: string) {
    return of({})
  }

  removeCollaborator (_channelName: string, _collaboratorId: number) {
    return of({})
  }

  importVideos (_channelName: string, _urlOrBody?: any, _syncId?: number) {
    return of({})
  }
}
