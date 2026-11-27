import { Account as AccountServerModel } from '@peertube/peertube-models'
import { Actor } from './actor.model'

export class Account extends Actor implements AccountServerModel {
  description?: string
  userId?: number

  static GET_DEFAULT_AVATAR_URL (_size?: number): string {
    return '/client/assets/images/default-avatar-account.svg'
  }

  constructor (hash: Partial<AccountServerModel> = {}) {
    super(hash)
  }
}
