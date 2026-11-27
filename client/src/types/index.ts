export type LinkType = 'internal' | 'external' | 'lazy-load'

export type { SelectChannelItem, SelectOptionsGroup, SelectOptionsItem } from './select-options-item.model'

export interface SelectRadioItem {
  id: any
  label: string
  description?: string
}
