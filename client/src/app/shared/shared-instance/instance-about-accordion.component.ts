import { CommonModule } from '@angular/common'
import { booleanAttribute, ChangeDetectionStrategy, Component, inject, input, OnInit, output, signal } from '@angular/core'
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap'
import { AboutHTML, InstanceService } from '@app/shared/shared-main/instance/instance.service'

@Component({
  selector: 'my-instance-about-accordion',
  template: `
    <div ngbAccordion>
      @if (panels()?.terms !== false && aboutHtml.terms) {
        <div ngbAccordionItem [collapsed]="!termsExpanded">
          <h2 ngbAccordionHeader>
            <button ngbAccordionButton i18n>Terms</button>
          </h2>
          <div ngbAccordionCollapse>
            <div ngbAccordionBody>
              <ng-template>
                <div [innerHTML]="aboutHtml.terms"></div>
              </ng-template>
            </div>
          </div>
        </div>
      }
      @if (panels()?.codeOfConduct !== false && aboutHtml.codeOfConduct) {
        <div ngbAccordionItem [collapsed]="!codeOfConductExpanded">
          <h2 ngbAccordionHeader>
            <button ngbAccordionButton i18n>Code of conduct</button>
          </h2>
          <div ngbAccordionCollapse>
            <div ngbAccordionBody>
              <ng-template>
                <div [innerHTML]="aboutHtml.codeOfConduct"></div>
              </ng-template>
            </div>
          </div>
        </div>
      }
      @if (panels()?.moderation !== false && aboutHtml.moderationInformation) {
        <div ngbAccordionItem>
          <h2 ngbAccordionHeader>
            <button ngbAccordionButton i18n>Moderation information</button>
          </h2>
          <div ngbAccordionCollapse>
            <div ngbAccordionBody>
              <ng-template>
                <div [innerHTML]="aboutHtml.moderationInformation"></div>
              </ng-template>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, NgbAccordionModule ]
})
export class InstanceAboutAccordionComponent implements OnInit {
  private instanceService = inject(InstanceService)

  readonly displayInstanceName = input(true, { transform: booleanAttribute })
  readonly panels = input<Record<string, boolean>>({})
  readonly pluginScope = input<string>()
  readonly pluginHook = input<string>()

  readonly init = output<InstanceAboutAccordionComponent>()

  aboutHtml: AboutHTML = {
    terms: '',
    codeOfConduct: '',
    moderationInformation: '',
    administrator: '',
    creationReason: '',
    maintenanceLifetime: '',
    businessModel: '',
    hardwareInformation: ''
  }

  termsExpanded = false
  codeOfConductExpanded = false
  readonly accordion = signal<any>({
    expandAll: () => {
      this.termsExpanded = true
      this.codeOfConductExpanded = true
    },
    collapseAll: () => {
      this.termsExpanded = false
      this.codeOfConductExpanded = false
    }
  })

  ngOnInit () {
    this.instanceService.getAboutWithCache().subscribe(about => {
      this.instanceService.buildHtml(about).then(html => {
        this.aboutHtml = html
        this.init.emit(this)
      })
    })
  }

  expandTerms () {
    this.termsExpanded = true
  }

  expandCodeOfConduct () {
    this.codeOfConductExpanded = true
  }
}
