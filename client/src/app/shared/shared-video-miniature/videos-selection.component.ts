import { CommonModule } from '@angular/common'
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  input,
  model,
  OnInit,
  TemplateRef
} from '@angular/core'
import { ComponentPagination, User } from '@app/core'
import { Video } from '@app/shared/shared-main/video/video.model'
import { ResultList } from '@peertube/peertube-models'
import { Observable } from 'rxjs'
import { MiniatureDisplayOptions, VideoMiniatureComponent } from './video-miniature.component'

@Component({
  selector: 'my-videos-selection',
  template: `
    <div>
      @if (videos().length === 0 && !loading) {
        <div class="text-muted py-4">{{ noResultMessage() }}</div>
      }
      <div class="videos">
        @for (video of videos(); track video.id || video.uuid) {
          <div class="mb-3">
            <my-video-miniature
              [video]="video"
              [displayOptions]="miniatureDisplayOptions()"
              [user]="user()"
            ></my-video-miniature>
            @if (rowButtonsTemplate) {
              <ng-container *ngTemplateOutlet="rowButtonsTemplate; context: { $implicit: video }"></ng-container>
            }
          </div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, VideoMiniatureComponent ]
})
export class VideosSelectionComponent implements OnInit {
  readonly pagination = input<ComponentPagination>()
  readonly videos = model<Video[]>([])
  readonly miniatureDisplayOptions = input<MiniatureDisplayOptions>({ date: true, views: true, by: true, avatar: true })
  readonly titlePage = input<string>('')
  readonly getVideosObservableFunction = input<(pagination: ComponentPagination) => Observable<ResultList<Video>>>()
  readonly user = input<User>()
  readonly noResultMessage = input<string>($localize`No videos found.`)
  readonly enableSelection = input(false, { transform: booleanAttribute })
  readonly disabled = input(false, { transform: booleanAttribute })

  @ContentChild(TemplateRef) rowButtonsTemplate?: TemplateRef<any>

  loading = false

  ngOnInit () {
    this.reload()
  }

  reloadVideos () {
    this.reload()
  }

  reload () {
    const fn = this.getVideosObservableFunction()
    const pag = this.pagination()
    if (!fn || !pag) return
    this.loading = true
    fn(pag).subscribe({
      next: res => {
        this.videos.set(res.data || [])
        this.loading = false
      },
      error: () => {
        this.loading = false
      }
    })
  }
}
