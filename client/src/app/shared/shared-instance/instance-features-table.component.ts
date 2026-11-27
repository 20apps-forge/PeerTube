import { CommonModule } from '@angular/common'
import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { ServerService } from '@app/core'
import { FeatureBooleanComponent } from './feature-boolean.component'

@Component({
  selector: 'my-instance-features-table',
  template: `
    <div class="table-responsive">
      <table class="table table-striped">
        <tbody>
          <tr>
            <th i18n>Instance version</th>
            <td>{{ serverVersion }}</td>
          </tr>
          <tr>
            <th i18n>Live streaming</th>
            <td><my-feature-boolean [value]="liveEnabled"></my-feature-boolean></td>
          </tr>
          <tr>
            <th i18n>User registration</th>
            <td><my-feature-boolean [value]="signupAllowed"></my-feature-boolean></td>
          </tr>
          <tr>
            <th i18n>Video transcoding</th>
            <td><my-feature-boolean [value]="transcodingEnabled"></my-feature-boolean></td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FeatureBooleanComponent ]
})
export class InstanceFeaturesTableComponent {
  private serverService = inject(ServerService)

  get config () {
    return this.serverService.getHTMLConfig()
  }

  get serverVersion () {
    return this.config?.serverVersion || '7.x'
  }

  get liveEnabled () {
    return Boolean(this.config?.live?.enabled)
  }

  get signupAllowed () {
    return Boolean(this.config?.signup?.allowed)
  }

  get transcodingEnabled () {
    return Boolean(this.config?.transcoding?.hls?.enabled || this.config?.transcoding?.webVideos?.enabled)
  }
}
