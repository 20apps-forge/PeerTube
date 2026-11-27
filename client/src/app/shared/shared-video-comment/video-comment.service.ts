import { HttpClient, HttpParams } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { ComponentPagination, RestExtractor, RestService } from '@app/core'
import { environment } from 'src/environments/environment'
import { ResultList, VideoComment as VideoCommentServer, VideoCommentThreadTree as ServerTree } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'
import { catchError, map } from 'rxjs/operators'
import { VideoCommentThreadTree } from './video-comment-thread-tree.model'
import { VideoComment } from './video-comment.model'

@Injectable({ providedIn: 'root' })
export class VideoCommentService {
  static BASE_VIDEO_URL = environment.apiUrl + '/api/v1/videos/'
  static BASE_FEEDS_URL = '/feeds/video-comments'
  static REPLIES_PER_PAGE = 10

  private authHttp = inject(HttpClient)
  private restExtractor = inject(RestExtractor)
  private restService = inject(RestService)

  getMaxInlineCommentDepth (): number {
    return 3
  }

  getVideoCommentThreads (options: {
    videoId: string | number
    componentPagination: ComponentPagination
    sort?: string
    videoPassword?: string
  }): Observable<ResultList<VideoComment> & { totalNotDeletedComments?: number }> {
    const pagination = this.restService.componentToRestPagination(options.componentPagination)
    const params = this.restService.addRestGetParams(new HttpParams(), pagination, options.sort || '-createdAt')

    return this.authHttp.get<ResultList<VideoCommentServer> & { totalNotDeletedComments?: number }>(
      `${VideoCommentService.BASE_VIDEO_URL}${options.videoId}/comment-threads`,
      { params }
    ).pipe(
      map(res => ({
        total: res.total,
        totalNotDeletedComments: res.totalNotDeletedComments ?? res.total,
        data: (res.data || []).map(c => new VideoComment(c))
      })),
      catchError(() => of({ total: 0, totalNotDeletedComments: 0, data: [] }))
    )
  }

  listThreads (options: {
    videoId: string | number
    componentPagination: ComponentPagination
    sort?: string
    videoPassword?: string
  }) {
    return this.getVideoCommentThreads(options)
  }

  getVideoThreadComments (options: {
    videoId: string | number
    threadId: number
    maxDepth?: number
    videoPassword?: string
  }): Observable<VideoCommentThreadTree> {
    return this.authHttp.get<ServerTree>(
      `${VideoCommentService.BASE_VIDEO_URL}${options.videoId}/comment-threads/${options.threadId}`
    ).pipe(
      map(tree => this.mapTree(tree)),
      catchError(() => of({ comment: new VideoComment({ id: options.threadId, text: '' }), children: [] }))
    )
  }

  getThread (options: {
    videoId: string | number
    threadId: number
    maxDepth?: number
    videoPassword?: string
  }) {
    return this.getVideoThreadComments(options)
  }

  getMissingReplies (_options: any): Observable<{ total: number; data: VideoCommentThreadTree[] }> {
    return of({ total: 0, data: [] })
  }

  createThread (options: {
    videoId: string | number
    text: string
    videoPassword?: string
  }): Observable<VideoComment> {
    return this.authHttp.post<{ comment: VideoCommentServer }>(
      `${VideoCommentService.BASE_VIDEO_URL}${options.videoId}/comment-threads`,
      { text: options.text }
    ).pipe(
      map(res => new VideoComment(res.comment)),
      catchError(err => this.restExtractor.handleError(err))
    )
  }

  addCommentThread (videoId: string | number, comment: { text: string } & Record<string, any>, videoPassword?: string): Observable<VideoComment> {
    return this.createThread({ videoId, text: comment.text, videoPassword })
  }

  createReply (options: {
    videoId: string | number
    commentId: number
    text: string
    videoPassword?: string
  }): Observable<VideoComment> {
    return this.authHttp.post<{ comment: VideoCommentServer }>(
      `${VideoCommentService.BASE_VIDEO_URL}${options.videoId}/comments/${options.commentId}`,
      { text: options.text }
    ).pipe(
      map(res => new VideoComment(res.comment)),
      catchError(err => this.restExtractor.handleError(err))
    )
  }

  addCommentReply (options: {
    videoId: string | number
    inReplyToCommentId: number
    comment: { text: string } & Record<string, any>
    videoPassword?: string
  }): Observable<VideoComment> {
    return this.createReply({
      videoId: options.videoId,
      commentId: options.inReplyToCommentId,
      text: options.comment.text,
      videoPassword: options.videoPassword
    })
  }

  deleteVideoComment (videoId: string | number, commentId: number) {
    return this.authHttp.delete(`${VideoCommentService.BASE_VIDEO_URL}${videoId}/comments/${commentId}`)
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  deleteComments (comments: { videoId: number | string; commentId: number }[]) {
    if (!comments.length) return of([])
    return this.deleteVideoComment(comments[0].videoId, comments[0].commentId)
  }

  approveVideoComment (videoId: string | number, commentId: number) {
    return this.authHttp.post(`${VideoCommentService.BASE_VIDEO_URL}${videoId}/comments/${commentId}/approve`, {})
      .pipe(catchError(err => this.restExtractor.handleError(err)))
  }

  approveComments (comments: { videoId: number | string; commentId: number }[]) {
    if (!comments.length) return of([])
    return this.approveVideoComment(comments[0].videoId, comments[0].commentId)
  }

  getCommentFeedUrl (videoId: string | number): string {
    return `${environment.apiUrl}/feeds/video-comments.xml?videoId=${videoId}`
  }

  getVideoCommentsFeeds (video: any) {
    return [ { format: 'rss' as const, label: 'RSS', url: this.getCommentFeedUrl(video?.id || 1) } ]
  }

  private mapTree (tree: ServerTree): VideoCommentThreadTree {
    return {
      comment: new VideoComment(tree.comment),
      children: (tree.children || []).map(c => this.mapTree(c))
    }
  }
}
