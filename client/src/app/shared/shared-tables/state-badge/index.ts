export function getStateBadgeClasses (stateId: number): string {
  switch (stateId) {
    case 1:
      return 'badge-green'
    case 2:
    case 3:
      return 'badge-yellow'
    case 4:
    case 5:
      return 'badge-red'
    default:
      return 'badge-secondary'
  }
}
