import { CommonModule } from '@angular/common'
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  input,
  OnInit,
  TemplateRef
} from '@angular/core'
import { FormsModule } from '@angular/forms'
import { Params } from '@angular/router'
import { RestPagination } from '@app/core'
import { AdvancedFilterDef } from '@app/shared/shared-forms/advanced-input-filter.component'
import { DropdownAction } from '@app/shared/shared-main/buttons/action-dropdown.component'
import { ResultList } from '@peertube/peertube-models'
import { SortMeta } from 'primeng/api'
import { Observable } from 'rxjs'

export type TableQueryParams = any

export interface TableColumnInfo<T extends string = string> {
  id: T
  label: string
  labelSmall?: string
  selected?: boolean
  sortable?: boolean
  sortKey?: string
  class?: string
  isDisplayed?: () => boolean
}

export interface DataLoaderOptionsBase {
  pagination: RestPagination
  sort: SortMeta
  search?: string
}

@Component({
  selector: 'my-table',
  template: `
    <div class="pt-table-container">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div>
          @if (totalTitleTemplate) {
            <ng-container *ngTemplateOutlet="totalTitleTemplate; context: { $implicit: totalRecords }"></ng-container>
          } @else {
            <span>{{ totalRecords }}</span>
          }
        </div>
        @if (searchInput()) {
          <input
            type="search"
            class="form-control form-control-sm"
            style="max-width: 240px;"
            [(ngModel)]="search"
            (ngModelChange)="onFiltersChange()"
            placeholder="Search..."
          />
        }
      </div>

      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead>
            <tr>
              @for (col of visibleColumns; track col.id) {
                <th>{{ col.label }}</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of rows; track $index) {
              <tr>
                @if (tableCellsTemplate) {
                  <ng-container *ngTemplateOutlet="tableCellsTemplate; context: { $implicit: row }"></ng-container>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ CommonModule, FormsModule ]
})
export class TableComponent<
  Row = any,
  LoaderParam extends DataLoaderOptionsBase = DataLoaderOptionsBase,
  ColName extends string = string,
  QParams extends Params = Params
> implements OnInit {
  readonly key = input<string>('')
  readonly defaultColumns = input<TableColumnInfo<ColName>[]>([])
  readonly defaultSort = input<string>('createdAt')
  readonly paginatorText = input<string>('')
  readonly defaultRowsPerPage = input<number | string>(10)
  readonly bulkActions = input<DropdownAction<Row[]>[][]>([])
  readonly dataLoader = input<(options: LoaderParam) => Observable<ResultList<Row>>>()
  readonly customParseQueryParams = input<(params: QParams) => Partial<LoaderParam>>()
  readonly customUpdateUrl = input<(params: Partial<LoaderParam>) => QParams>()
  readonly searchInput = input(false, { transform: booleanAttribute })
  readonly inputFilters = input<AdvancedFilterDef<LoaderParam>[]>([])
  readonly canUseMatchSort = input(false, { transform: booleanAttribute })
  readonly hasExpandedRow = input(false, { transform: booleanAttribute })
  readonly reorderableRows = input(false, { transform: booleanAttribute })
  readonly defaultInputFilterValues = input<Record<string, any>>({})

  @ContentChild('totalTitle') totalTitleTemplate?: TemplateRef<any>
  @ContentChild('tableCells') tableCellsTemplate?: TemplateRef<any>
  @ContentChild('rowExpansion') rowExpansionTemplate?: TemplateRef<any>

  rows: Row[] = []
  totalRecords = 0
  search = ''
  columns: TableColumnInfo<ColName>[] = []

  get data (): Row[] {
    return this.rows
  }

  ngOnInit () {
    this.columns = [ ...this.defaultColumns() ]
    this.loadData()
  }

  get visibleColumns () {
    return this.columns.filter(c => c.selected !== false && (!c.isDisplayed || c.isDisplayed()))
  }

  isColumnDisplayed (id: string): boolean {
    const col = this.columns.find(c => c.id === id)
    if (!col) return true
    if (col.isDisplayed && !col.isDisplayed()) return false
    return col.selected !== false
  }

  reloadData () {
    this.loadData()
  }

  onFiltersChange () {
    this.loadData()
  }

  loadData (_options?: { skipLoader?: boolean }) {
    const loader = this.dataLoader()
    if (!loader) return

    const params = {
      pagination: { start: 0, count: Number(this.defaultRowsPerPage()) || 10 },
      sort: { field: this.defaultSort(), order: -1 },
      search: this.search || undefined
    } as LoaderParam

    loader(params).subscribe({
      next: res => {
        this.rows = res.data || []
        this.totalRecords = res.total || 0
      },
      error: () => {
        this.rows = []
        this.totalRecords = 0
      }
    })
  }
}
