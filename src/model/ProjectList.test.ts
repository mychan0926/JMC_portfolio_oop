import { describe, expect, it } from 'vitest'
import { Project } from './Project'
import { ProjectList } from './ProjectList'

function makeProject(id: string, tags: string[]) {
  return new Project({
    id,
    title: id + ' 게임',
    year: 2026,
    genre: 'Action',
    description: '',
    tags,
    videos: [{ label: '영상', id: 'v' + id }],
  })
}

describe('ProjectList', () => {
  it('빈 목록은 0개를 돌려준다', () => {
    const list = new ProjectList()
    expect(list.size()).toBe(0)
    expect(list.getAll()).toEqual([])
    expect(list.getTags()).toEqual([])
  })

  it('프로젝트를 추가한 순서대로 보관한다', () => {
    const list = new ProjectList()
    list.add(makeProject('a', []))
    list.add(makeProject('b', []))
    expect(list.getAll().map(project => project.id)).toEqual(['a', 'b'])
  })

  it('같은 id는 거부하고 기존 목록은 그대로 둔다', () => {
    const list = new ProjectList()
    list.add(makeProject('a', ['Unity']))
    expect(() => list.add(makeProject('a', ['3D']))).toThrow('이미 등록된')
    expect(list.size()).toBe(1)
    expect(list.getAll()[0].hasTag('Unity')).toBe(true)
  })

  it('getAll로 받은 배열을 바꿔도 원본은 그대로다', () => {
    const list = new ProjectList()
    list.add(makeProject('a', []))
    const copy = list.getAll()
    copy.pop()
    copy.push(makeProject('x', []))
    expect(list.getAll().map(project => project.id)).toEqual(['a'])
  })

  it('전체 태그를 중복 없이 처음 나온 순서로 돌려준다', () => {
    const list = new ProjectList()
    list.add(makeProject('a', ['Unity', '3D']))
    list.add(makeProject('b', ['3D', '2D']))
    expect(list.getTags()).toEqual(['Unity', '3D', '2D'])
  })
})
