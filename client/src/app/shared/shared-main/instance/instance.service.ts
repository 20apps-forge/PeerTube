import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { About } from '@peertube/peertube-models'
import { Observable, of } from 'rxjs'
import { catchError, shareReplay } from 'rxjs/operators'
import { environment } from '../../../../environments/environment'

export interface AboutHTML {
  terms: string
  codeOfConduct: string
  moderationInformation: string
  administrator: string
  creationReason: string
  maintenanceLifetime: string
  businessModel: string
  hardwareInformation: string
}

@Injectable({ providedIn: 'root' })
export class InstanceService {
  private http = inject(HttpClient)
  private aboutObs?: Observable<About>

  getAbout (): Observable<About> {
    return this.http.get<About>(environment.apiUrl + '/api/v1/config/about')
  }

  getAboutWithCache (): Observable<About> {
    if (!this.aboutObs) {
      this.aboutObs = this.getAbout().pipe(shareReplay(1))
    }
    return this.aboutObs
  }

  listFollowings (options: any = {}) {
    return this.http.get<any>(environment.apiUrl + '/api/v1/server/following', { params: options })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  listFollowers (options: any = {}) {
    return this.http.get<any>(environment.apiUrl + '/api/v1/server/followers', { params: options })
      .pipe(catchError(() => of({ total: 0, data: [] })))
  }

  contactAdministrator (fromEmailOrBody: any, fromName?: string, subject?: string, body?: string) {
    const payload = typeof fromEmailOrBody === 'string'
      ? { fromEmail: fromEmailOrBody, fromName, subject, body }
      : fromEmailOrBody
    return this.http.post(environment.apiUrl + '/api/v1/server/contact', payload)
  }

  async buildHtml (about: About): Promise<AboutHTML> {
    const inst = about?.instance || ({} as About['instance'])
    return {
      terms: inst.terms || '',
      codeOfConduct: inst.codeOfConduct || '',
      moderationInformation: inst.moderationInformation || '',
      administrator: inst.administrator || '',
      creationReason: inst.creationReason || '',
      maintenanceLifetime: inst.maintenanceLifetime || '',
      businessModel: inst.businessModel || '',
      hardwareInformation: inst.hardwareInformation || ''
    }
  }

  async buildTranslatedLanguages (about: About): Promise<string[]> {
    return about?.instance?.languages || []
  }

  async buildTranslatedCategories (about: About): Promise<string[]> {
    return (about?.instance?.categories || []).map(c => String(c))
  }
}
