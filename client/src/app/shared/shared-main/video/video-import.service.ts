import { Injectable } from '@angular/core'
import { VideoImport } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class VideoImportService {
  listMyVideoImports (_options: any = {}) { return of({ total: 0, data: [] }) }
  importVideo (_data: any): Observable<any> { return of({ video: { id: 1, uuid: '7f1b52c1-9c9c-4e82-9e77-000000000001', shortUUID: '7f1b52c101' } }) }
  retryVideoImport (_idOrImport: number | VideoImport) { return of({}) }
  retryVideoImportByVideos (_videos: any[]) { return of({}) }
  cancelVideoImport (_idOrImport: number | VideoImport) { return of({}) }
  deleteVideoImport (_idOrImport: number | VideoImport) { return of({}) }
}
