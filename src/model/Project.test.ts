import { describe, expect, it } from 'vitest'
import { Project, type ProjectInfo } from './Project'

function makeInfo(change: Partial<ProjectInfo> = {}): ProjectInfo {
  return {
    id: 'test',
    title: '테스트 게임',
    year: 2026,
    genre: 'Puzzle',
    description: '설명',
    tags: ['Unity'],
    videos: [{ label: '플레이 영상', id: 'abc' }],
    ...change,
  }
}

describe('Project', () => {
  it('올바른 정보로 만들 수 있다', () => {
    const project = new Project(makeInfo())
    expect(project.title).toBe('테스트 게임')
    expect(project.label()).toBe('2026 · Puzzle')
    expect(project.firstVideo().id).toBe('abc')
  })

  it('제목이 비어 있으면 거부한다', () => {
    expect(() => new Project(makeInfo({ title: '   ' }))).toThrow('제목')
  })

  it('영상이 없으면 거부한다', () => {
    expect(() => new Project(makeInfo({ videos: [] }))).toThrow('영상')
  })

  it('연도가 이상하면 거부한다', () => {
    expect(() => new Project(makeInfo({ year: 1999 }))).toThrow('연도')
    expect(() => new Project(makeInfo({ year: 2025.5 }))).toThrow('연도')
  })

  it('장르가 비어 있으면 거부한다', () => {
    expect(() => new Project(makeInfo({ genre: '' }))).toThrow('장르')
  })

  it('비어 있는 태그가 있으면 거부한다', () => {
    expect(() => new Project(makeInfo({ tags: ['Unity', ' '] }))).toThrow('태그')
  })

  it('영상 id가 비어 있으면 거부한다', () => {
    expect(() => new Project(makeInfo({ videos: [{ label: '영상', id: '' }] }))).toThrow('영상 id')
  })

  it('같은 태그는 한 번만 저장한다', () => {
    const project = new Project(makeInfo({ tags: ['Unity', '3D', 'Unity'] }))
    expect(project.getTags()).toEqual(['Unity', '3D'])
  })

  it('넘겨준 배열을 나중에 바꿔도 프로젝트는 바뀌지 않는다', () => {
    const tags = ['Unity']
    const project = new Project(makeInfo({ tags }))
    tags.push('3D')
    expect(project.getTags()).toEqual(['Unity'])
  })

  it('getTags로 받은 배열을 바꿔도 프로젝트는 바뀌지 않는다', () => {
    const project = new Project(makeInfo())
    project.getTags().push('3D')
    expect(project.hasTag('3D')).toBe(false)
  })

  it('일반 프로젝트는 맵이 없다', () => {
    expect(new Project(makeInfo()).getMapRooms()).toBeNull()
  })
})
