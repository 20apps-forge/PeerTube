export interface SelectOptionsItem<T = number | string> {
  id: T
  label: string
  description?: string
  group?: string
  disabled?: boolean
  classes?: string[]
}

export interface SelectOptionsGroup {
  label: string
  items: SelectOptionsItem[]
}

export interface SelectChannelItem extends SelectOptionsItem<number> {
  id: number
  name: string
  label: string
  displayName?: string
  support?: string
  editor?: boolean
  collaborate?: boolean
  owner?: boolean
  imageUrl?: string
  ownerAccountId?: number
  ownerAccountName?: string
  updatedAt?: Date | string
}
