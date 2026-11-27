import type { DropdownAction } from './action-dropdown.component'
export type { DropdownAction } from './action-dropdown.component'

export interface DropdownActionChild {
  label: string
  handler?: (entry: any) => void
}

export interface DropdownActionForBuilder<T = any> {
  label: string | ((entries?: T[]) => string)
  description?: string | ((entries?: T[]) => string)
  title?: string
  iconName?: DropdownAction<T>['iconName']
  handler?: (entries: T[]) => void
  linkBuilder?: (entry?: T) => any
  isHeader?: boolean
  isDisplayed?: (entry: T) => boolean
  isDisabled?: (entry: T) => boolean
  enableBulk?: boolean
  class?: string[]
}

export function buildDropdownSimpleAndBulkActions<T = any> (
  groups: DropdownActionForBuilder<T>[][]
): {
  simpleActions: DropdownAction<T>[][]
  bulkActions: DropdownAction<T[]>[][]
} {
  const resolveText = (val: string | ((entries?: T[]) => string) | undefined, entries: T[]): string | undefined => {
    if (typeof val === 'function') return val(entries)
    return val
  }

  const simpleActions: DropdownAction<T>[][] = groups.map(group =>
    group.map(a => ({
      label: resolveText(a.label, []) || '',
      description: resolveText(a.description, []),
      title: a.title,
      iconName: a.iconName,
      isHeader: a.isHeader,
      linkBuilder: a.linkBuilder,
      handler: (entry: T) => a.handler?.([ entry ]),
      isDisplayed: a.isDisplayed,
      isDisabled: a.isDisabled,
      class: a.class
    }))
  )

  const bulkActions: DropdownAction<T[]>[][] = groups
    .map(group =>
      group
        .filter(a => a.enableBulk !== false)
        .map(a => ({
          label: resolveText(a.label, []) || '',
          description: resolveText(a.description, []),
          title: a.title,
          iconName: a.iconName,
          isHeader: a.isHeader,
          handler: (entries: T[]) => a.handler?.(entries),
          isDisplayed: a.isDisplayed
            ? (entries: T[]) => entries.every(e => a.isDisplayed!(e))
            : undefined,
          isDisabled: a.isDisabled
            ? (entries: T[]) => entries.some(e => a.isDisabled!(e))
            : undefined,
          class: a.class
        }))
    )
    .filter(group => group.length > 0)

  return { simpleActions, bulkActions }
}
