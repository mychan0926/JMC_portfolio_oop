export type Video = {
  label: string
  id: string
}

export type ProjectInfo = {
  id: string
  title: string
  year: number
  genre: string
  description: string
  tags: string[]
  videos: Video[]
  mapRooms?: number[]
}

export class Project {
  readonly id: string
  readonly title: string
  readonly year: number
  readonly genre: string
  readonly description: string
  private tags: string[]
  private videos: Video[]

  constructor(info: ProjectInfo) {
    if (info.id.trim() === '') throw new Error('프로젝트 id가 비어 있습니다')
    if (info.title.trim() === '') throw new Error('프로젝트 제목이 비어 있습니다')
    if (!Number.isInteger(info.year) || info.year < 2000) throw new Error('연도가 올바르지 않습니다: ' + info.year)
    if (info.genre.trim() === '') throw new Error('장르가 비어 있습니다: ' + info.title)
    if (info.tags.some(tag => tag.trim() === '')) throw new Error('비어 있는 태그가 있습니다: ' + info.title)
    if (info.videos.length === 0) throw new Error('영상이 최소 1개 필요합니다: ' + info.title)
    if (info.videos.some(video => video.id.trim() === '')) throw new Error('영상 id가 비어 있습니다: ' + info.title)

    this.id = info.id
    this.title = info.title
    this.year = info.year
    this.genre = info.genre
    this.description = info.description
    this.tags = [...new Set(info.tags)]
    this.videos = info.videos.map(video => ({ ...video }))
  }

  getTags() {
    return [...this.tags]
  }

  getVideos() {
    return this.videos.map(video => ({ ...video }))
  }

  firstVideo() {
    return { ...this.videos[0] }
  }

  hasTag(tag: string) {
    return this.tags.includes(tag)
  }

  label() {
    return this.year + ' · ' + this.genre
  }

  getMapRooms(): number[] | null {
    return null
  }
}
