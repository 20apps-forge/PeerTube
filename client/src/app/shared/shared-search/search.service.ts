import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { ComponentPaginationLight, RestService } from '@app/core'
import { VideoChannel } from '@app/shared/shared-main/channel/video-channel.model'
import { Video } from '@app/shared/shared-main/video/video.model'
import { VideoPlaylist } from '@app/shared/shared-video-playlist/video-playlist.model'
import { environment } from 'src/environments/environment'
import {
  ResultList,
  Video as VideoServer,
  VideoChannel as VideoChannelServer,
  VideoPlaylist as VideoPlaylistServer
} from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { AdvancedSearch } from './advanced-search.model'

@Injectable({ providedIn: 'root' })
export class SearchService {
  static BASE_SEARCH_URL = environment.apiUrl + '/api/v1/search/'

  private authHttp = inject(HttpClient)
  private restService = inject(RestService)

  searchVideos (options: {
    search?: string
    componentPagination?: ComponentPaginationLight
    advancedSearch?: AdvancedSearch
    skipCount?: boolean
  }): Observable<ResultList<Video>> {
    const pagination = this.restService.componentToRestPagination(options.componentPagination || { currentPage: 1, itemsPerPage: 10 })
    let params = this.restService.addRestGetParams(new HttpParams(), pagination, options.advancedSearch?.sort || '-match')
    if (options.search) params = params.set('search', options.search)
    if (options.skipCount) params = params.set('skipCount', 'true')
    if (options.advancedSearch?.uuids?.length) {
      for (const u of options.advancedSearch.uuids) params = params.append('uuids', u)
    }

    return this.authHttp.get<ResultList<VideoServer>>(SearchService.BASE_SEARCH_URL + 'videos', { params })
      .pipe(
        map(res => ({
          total: res.total,
          data: (res.data || []).map(v => new Video(v))
        })),
        catchError(() => of({ total: 0, data: [] }))
      )
  }

  searchVideoChannels (options: {
    search?: string
    componentPagination?: ComponentPaginationLight
    advancedSearch?: AdvancedSearch
  }): Observable<ResultList<VideoChannel>> {
    const pagination = this.restService.componentToRestPagination(options.componentPagination || { currentPage: 1, itemsPerPage: 10 })
    let params = this.restService.addRestGetParams(new HttpParams(), pagination, '-match')
    if (options.search) params = params.set('search', options.search)

    return this.authHttp.get<ResultList<VideoChannelServer>>(SearchService.BASE_SEARCH_URL + 'video-channels', { params })
      .pipe(
        map(res => ({
          total: res.total,
          data: (res.data || []).map(c => new VideoChannel(c))
        })),
        catchError(() => of({ total: 0, data: [] }))
      )
  }

  searchVideoPlaylists (options: {
    search?: string
    componentPagination?: ComponentPaginationLight
    advancedSearch?: AdvancedSearch
  }): Observable<ResultList<VideoPlaylist>> {
    const pagination = this.restService.componentToRestPagination(options.componentPagination || { currentPage: 1, itemsPerPage: 10 })
    let params = this.restService.addRestGetParams(new HttpParams(), pagination, '-match')
    if (options.search) params = params.set('search', options.search)

    return this.authHttp.get<ResultList<VideoPlaylistServer>>(SearchService.BASE_SEARCH_URL + 'video-playlists', { params })
      .pipe(
        map(res => ({
          total: res.total,
          data: (res.data || []).map(p => new VideoPlaylist(p))
        })),
        catchError(() => of({ total: 0, data: [] }))
      )
  }
}
