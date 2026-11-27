import { CommonModule } from '@angular/common'
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  OnChanges,
  OnInit,
  output
} from '@angular/core'
import { FormsModule } from '@angular/forms'
import { AuthService, ComponentPaginationLight, hasMoreItems } from '@app/core'
import { InfiniteScrollerDirective } from '@app/shared/shared-main/common/infinite-scroller.directive'
import { LoaderComponent } from '@app/shared/shared-main/common/loader.component'
import { FeedComponent } from '@app/shared/shared-main/feeds/feed.component'
import { Syndication } from '@app/shared/shared-main/feeds/syndication.model'
import { Video } from '@app/shared/shared-main/video/video.model'
import { ResultList, VideoSortField } from '@peertube/peertube-models'
import { Observable, Subject } from 'rxjs'
import { VideoFilters, VideoFilterScope } from './video-filters.model'
import { MiniatureDisplayOptions, VideoMiniatureComponent } from './video-miniature.component'

@Component({
  selector: 'my-videos-list',
  template: `
    <div class="margin-content">
      @if (displayFilters()) {
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <div class="d-flex align-items-center gap-2">
            <select class="form-select form-select-sm" style="width: auto;" [(ngModel)]="filters.sort" (ngModelChange)="onFilterChange()">
              <option value="-publishedAt" i18n>Recently added</option>
              <option value="-trending" i18n>Trending</option>
              <option value="-views" i18n>Most views</option>
              <option value="-likes" i18n>Most liked</option>
            </select>
            @if (!hideScopeFilter()) {
              <select class="form-select form-select-sm" style="width: auto;" [(ngModel)]="filters.scope" (ngModelChange)="onFilterChange()">
                <option [ngValue]="undefined" i18n>All instances</option>
                <option value="local" i18n>Local only</option>
              </select>
            }
          </div>
          @if (syndicationItems.length > 0) {
            <my-feed [syndicationItems]="syndicationItems"></my-feed>
          }
        </div>
      }

      @if (videos.length === 0 && !loading) {
        <div class="no-results text-muted py-4" i18n>No videos found.</div>
      }

      <div
        class="videos"
        [class.display-as-row]="displayAsRow()"
        myInfiniteScroller
        (nearOfBottom)="onNearOfBottom()"
        [dataObservable]="onDataSubject.asObservable()"
      >
        @for (video of videos; track video.id || video.uuid) {
          <my-video-miniature
            [video]="video"
            [displayOptions]="miniatureDisplayOptions"
            [displayAsRow]="displayAsRow()"
            [displayVideoActions]="true"
            [highlightLives]="highlightLives()"
            (videoRemoved)="reloadVideos()"
          ></my-video-miniature>
        }
      </div>

      @if (loading) {
        <div class="d-flex justify-content-center my-4">
          <my-loader [loading]="true" size="lg"></my-loader>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    CommonModule,
    FormsModule,
    VideoMiniatureComponent,
    InfiniteScrollerDirective,
    LoaderComponent,
    FeedComponent
  ]
})
export class VideosListComponent implements OnInit, OnChanges {
  private authService = inject(AuthService)

  readonly getVideosObservableFunction = input.required<(pagination: ComponentPaginationLight, filters: VideoFilters) => Observable<ResultList<Video>>>()
  readonly getSyndicationItemsFunction = input<(filters: VideoFilters) => Syndication[] | Promise<Syndication[]>>()
  readonly defaultSort = input<VideoSortField>('-publishedAt')
  readonly defaultScope = input<VideoFilterScope>()
  readonly displayFilters = input(false, { transform: booleanAttribute })
  readonly displayBy = input(true, { transform: booleanAttribute })
  readonly displayAsRow = input(false, { transform: booleanAttribute })
  readonly hideScopeFilter = input(false, { transform: booleanAttribute })
  readonly loadUserVideoPreferences = input(false, { transform: booleanAttribute })
  readonly groupByDate = input(false, { transform: booleanAttribute })
  readonly highlightLives = input(false, { transform: booleanAttribute })
  readonly disabled = input(false, { transform: booleanAttribute })
  readonly titlePage = input<string>('')
  readonly headerActions = input<any[]>([])

  readonly filtersChanged = output<VideoFilters>()
  readonly videosLoaded = output<Video[]>()

  videos: Video[] = []
  filters = new VideoFilters('-publishedAt')
  syndicationItems: Syndication[] = []
  loading = false
  onDataSubject = new Subject<any[]>()

  pagination: ComponentPaginationLight = {
    currentPage: 1,
    itemsPerPage: 20,
    totalItems: null
  }

  get miniatureDisplayOptions (): MiniatureDisplayOptions {
    return {
      date: true,
      views: true,
      by: this.displayBy(),
      avatar: true,
      privacyLabel: false
    }
  }

  ngOnInit () {
    this.filters = new VideoFilters(this.defaultSort() || '-publishedAt', this.defaultScope())
    this.loadSyndication()
    this.reloadVideos()
  }

  ngOnChanges () {
    if (!this.filters) {
      this.filters = new VideoFilters(this.defaultSort() || '-publishedAt', this.defaultScope())
    }
  }

  onFilterChange () {
    this.filtersChanged.emit(this.filters)
    this.loadSyndication()
    this.reloadVideos()
  }

  reloadVideos (reset = true) {
    if (this.disabled()) return
    const fn = this.getVideosObservableFunction()
    if (!fn) return

    if (reset) {
      this.pagination.currentPage = 1
      this.pagination.totalItems = null
      this.videos = []
    }

    this.loading = true
    fn({ ...this.pagination }, this.filters).subscribe({
      next: res => {
        const list = res?.data || []
        this.videos = reset ? list : this.videos.concat(list)
        this.pagination.totalItems = res?.total ?? this.videos.length
        this.onDataSubject.next(list)
        this.videosLoaded.emit(this.videos)
        this.loading = false
      },
      error: () => {
        this.loading = false
      }
    })
  }

  onNearOfBottom () {
    if (this.loading || this.disabled()) return
    if (!hasMoreItems(this.pagination)) return
    this.pagination.currentPage++
    this.reloadVideos(false)
  }

  private async loadSyndication () {
    const fn = this.getSyndicationItemsFunction()
    if (!fn) return
    try {
      this.syndicationItems = await fn(this.filters)
    } catch {
      this.syndicationItems = []
    }
  }
}
