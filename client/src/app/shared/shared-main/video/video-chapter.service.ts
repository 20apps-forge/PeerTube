import { Injectable } from '@angular/core'
import { VideoChapter } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class VideoChapterService {
  getChapters (_options: number | string | { videoId: number | string; videoPassword?: string }): Observable<{ chapters: VideoChapter[] }> {
    return of({ chapters: [] })
  }
  updateChapters (_videoId: number | string, _chapters: any) { return of({}) }
}
