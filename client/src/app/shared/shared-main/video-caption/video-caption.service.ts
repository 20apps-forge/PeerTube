import { Injectable } from '@angular/core'
import { ResultList, VideoCaption } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class VideoCaptionService {
  listCaptions (_videoId: number | string, _videoPassword?: string): Observable<ResultList<VideoCaption>> {
    return of({ total: 0, data: [] })
  }
  addCaption (_videoId: number | string, _language: string, _file: File) { return of({}) }
  updateCaptions (_videoId: number | string, _captions: any[]) { return of({}) }
  deleteCaption (_videoId: number | string, _language: string) { return of({}) }
  getCaptionContent (_options: { fileUrl: string }): Observable<string> { return of('') }
  generateCaption (_options: { videos: any[] }): Observable<{
    success: number
    alreadyHasCaptions: number
    alreadyBeingTranscribed: number
  }> {
    return of({ success: 0, alreadyHasCaptions: 0, alreadyBeingTranscribed: 0 })
  }
}
