import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { ComponentPaginationLight, RestExtractor, RestPagination, RestService } from '@app/core'
import { environment } from 'src/environments/environment'
import {
  ResultList,
  VideoPlaylist as VideoPlaylistServer,
  VideoPlaylistCreate,
  VideoPlaylistElement as ElementServer,
  VideoPlaylistElementCreate,
  VideoPlaylistUpdate,
  VideosExistInPlaylists
} from '@peertube/peertube-models'
import { SortMeta } from 'primeng/api'
import { Observable, of } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { VideoPlaylistElement } from './video-playlist-element.model'
import { VideoPlaylist } from './video-playlist.model'

@Injectable({ providedIn: 'root' })
export class VideoPlaylistService {
  static BASE_VIDEO_PLAYLIST_URL = environment.apiUrl + '/api/v1/video-playlists/'

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  getVideoPlaylist (id: string | number): Observable<VideoPlaylist> {
    return this.authHttp.get<VideoPlaylistServer>(VideoPlaylistService.BASE_VIDEO_PLAYLIST_URL + id)
      .pipe(
        map(p => new VideoPlaylist(p)),
        catchError(err => this.restExtractor.handleError(err))
      )
  }

  getPlaylistVideos (options: {
    videoPlaylistId: string | number
    componentPagination: ComponentPaginationLight
  }): Observable<ResultList<VideoPlaylistElement>> {
    const pagination = this.restService.componentToRestPagination(options.componentPagination)
    const params = this.restService.addRestGetParams(new HttpParams(), pagination)

    return this.authHttp.get<ResultList<ElementServer>>(
      `${VideoPlaylistService.BASE_VIDEO_PLAYLIST_URL}${options.videoPlaylistId}/videos`,
      { params }
    ).pipe(
      map(res => ({
        total: res.total,
        data: (res.data || []).map(e => new VideoPlaylistElement(e))
      })),
      catchError(() => of({ total: 0, data: [] }))
    )
  }

  listChannelPlaylists (options: {
    videoChannel: { nameWithHost: string }
    restPagination?: RestPagination
    componentPagination?: ComponentPaginationLight
    sort?: SortMeta | string
    search?: string
    includeCollaborations?: boolean
  }): Observable<ResultList<VideoPlaylist>> {
    const pagination = options.restPagination ||
      (options.componentPagination ? this.restService.componentToRestPagination(options.componentPagination) : { start: 0, count: 10 })
    const params = this.restService.addRestGetParams(new HttpParams(), pagination, options.sort)
    return this.authHttp.get<ResultList<VideoPlaylistServer>>(
      `${environment.apiUrl}/api/v1/video-channels/${options.videoChannel.nameWithHost}/video-playlists`,
      { params }
    ).pipe(
      map(res => ({
        total: res.total,
        data: (res.data || []).map(p => new VideoPlaylist(p))
      })),
      catchError(() => of({ total: 0, data: [] }))
    )
  }

  listAccountPlaylists (options: {
    account: { nameWithHost?: string, name: string }
    restPagination: RestPagination
    sort?: SortMeta | string
    search?: string
    includeCollaborations?: boolean
  }): Observable<ResultList<VideoPlaylist>> {
    const params = this.restService.addRestGetParams(new HttpParams(), options.restPagination, options.sort)
    return this.authHttp.get<ResultList<VideoPlaylistServer>>(
      `${environment.apiUrl}/api/v1/accounts/${options.account.nameWithHost || options.account.name}/video-playlists`,
      { params }
    ).pipe(
      map(res => ({
        total: res.total,
        data: (res.data || []).map(p => new VideoPlaylist(p))
      })),
      catchError(() => of({ total: 0, data: [] }))
    )
  }

  createVideoPlaylist (playlist: VideoPlaylistCreate) {
    return this.authHttp.post<{ videoPlaylist: VideoPlaylistServer }>(VideoPlaylistService.BASE_VIDEO_PLAYLIST_URL, playlist)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  updateVideoPlaylist (playlist: VideoPlaylist, playlistUpdate: VideoPlaylistUpdate) {
    return this.authHttp.put(VideoPlaylistService.BASE_VIDEO_PLAYLIST_URL + playlist.id, playlistUpdate)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  removeVideoPlaylist (playlist: VideoPlaylist) {
    return this.authHttp.delete(VideoPlaylistService.BASE_VIDEO_PLAYLIST_URL + playlist.id)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  addVideoInPlaylist (playlistId: number, body: VideoPlaylistElementCreate) {
    return this.authHttp.post(`${VideoPlaylistService.BASE_VIDEO_PLAYLIST_URL}${playlistId}/videos`, body)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  removeVideoFromPlaylist (playlistId: number, playlistElementId: number) {
    return this.authHttp.delete(`${VideoPlaylistService.BASE_VIDEO_PLAYLIST_URL}${playlistId}/videos/${playlistElementId}`)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  reorderVideosOfPlaylist (playlistId: number, startPosition: number, insertAfterPosition: number) {
    return this.authHttp.post(`${VideoPlaylistService.BASE_VIDEO_PLAYLIST_URL}${playlistId}/videos/reorder`, {
      startPosition,
      insertAfterPosition
    }).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  reorderPlaylistsOfChannel (channelName: string, startPosition: number, insertAfterPosition: number) {
    return this.authHttp.post(`${environment.apiUrl}/api/v1/video-channels/${channelName}/video-playlists/reorder`, {
      startPosition,
      insertAfterPosition
    }).pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  doVideosExistInPlaylist (videoIds: number[]): Observable<VideosExistInPlaylists> {
    if (!videoIds || videoIds.length === 0) return of({})
    let params = new HttpParams()
    for (const id of videoIds) params = params.append('videoIds', String(id))
    return this.authHttp.get<VideosExistInPlaylists>(environment.apiUrl + '/api/v1/users/me/video-playlists/videos-exist', { params })
      .pipe(catchError(() => of({})))
  }
}
