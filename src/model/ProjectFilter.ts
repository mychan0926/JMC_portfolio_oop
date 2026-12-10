import { ProjectList } from './ProjectList'

export const sortOrders = ['default', 'newest', 'oldest'] as const
export type SortOrder = typeof sortOrders[number]

export class ProjectFilter {
  readonly tag: string | null
  readonly order: SortOrder

  constructor(tag: string | null = null, order: string = 'default') {
    if (tag !== null && tag.trim() === '') throw new Error('태그가 비어 있습니다')
    if (!sortOrders.includes(order as SortOrder)) throw new Error('지원하지 않는 정렬입니다: ' + order)
    this.tag = tag
    this.order = order as SortOrder
  }

  selectTag(tag: string) {
    return new ProjectFilter(tag, this.order)
  }

  clearTag() {
    return new ProjectFilter(null, this.order)
  }

  changeOrder(order: string) {
    return new ProjectFilter(this.tag, order)
  }

  reset() {
    return new ProjectFilter()
  }

  isDefault() {
    return this.tag === null && this.order === 'default'
  }

  apply(list: ProjectList) {
    let result = list.getAll()
    if (this.tag !== null) {
      const tag = this.tag
      result = result.filter(project => project.hasTag(tag))
    }
    if (this.order === 'newest') result.sort((a, b) => b.year - a.year)
    if (this.order === 'oldest') result.sort((a, b) => a.year - b.year)
    return result
  }
}
