import { describe, expect, it } from 'vitest'
import { Project } from './Project'
import { ProjectList } from './ProjectList'
import { ProjectFilter } from './ProjectFilter'

function makeList() {
  const list = new ProjectList()
  const items: [string, number, string[]][] = [
    ['a', 2026, ['Unity']],
    ['b', 2024, ['3D']],
    ['c', 2026, ['Unity', '3D']],
    ['d', 2025, []],
  ]
  for (const [id, year, tags] of items) {
    list.add(new Project({ id, title: id, year, genre: 'Game', description: '', tags, videos: [{ label: '영상', id }] }))
  }
  return list
}

function ids(projects: Project[]) {
  return projects.map(project => project.id)
}

describe('ProjectFilter', () => {
  it('처음에는 원래 목록을 그대로 보여준다', () => {
    const filter = new ProjectFilter()
    expect(filter.isDefault()).toBe(true)
    expect(ids(filter.apply(makeList()))).toEqual(['a', 'b', 'c', 'd'])
  })

  it('태그를 고르면 그 태그가 있는 프로젝트만 남는다', () => {
    const filter = new ProjectFilter().selectTag('Unity')
    expect(ids(filter.apply(makeList()))).toEqual(['a', 'c'])
  })

  it('맞는 프로젝트가 없으면 빈 배열을 돌려준다', () => {
    const filter = new ProjectFilter().selectTag('VR')
    expect(filter.apply(makeList())).toEqual([])
  })

  it('태그를 해제하면 원래 목록으로 돌아온다', () => {
    const filter = new ProjectFilter().selectTag('3D').clearTag()
    expect(ids(filter.apply(makeList()))).toEqual(['a', 'b', 'c', 'd'])
  })

  it('최신순과 오래된순으로 정렬한다', () => {
    const list = makeList()
    expect(ids(new ProjectFilter().changeOrder('newest').apply(list))).toEqual(['a', 'c', 'd', 'b'])
    expect(ids(new ProjectFilter().changeOrder('oldest').apply(list))).toEqual(['b', 'd', 'a', 'c'])
  })

  it('태그와 정렬을 같이 적용할 수 있다', () => {
    const filter = new ProjectFilter().selectTag('3D').changeOrder('oldest')
    expect(ids(filter.apply(makeList()))).toEqual(['b', 'c'])
  })

  it('지원하지 않는 정렬은 거부하고 기존 조건은 그대로 남는다', () => {
    const filter = new ProjectFilter().selectTag('Unity').changeOrder('newest')
    expect(() => filter.changeOrder('random')).toThrow('정렬')
    expect(filter.tag).toBe('Unity')
    expect(filter.order).toBe('newest')
  })

  it('빈 태그는 거부한다', () => {
    expect(() => new ProjectFilter().selectTag(' ')).toThrow('태그')
  })

  it('조건을 바꾸면 새 필터가 생기고 이전 필터는 바뀌지 않는다', () => {
    const before = new ProjectFilter()
    const after = before.selectTag('Unity')
    expect(before.tag).toBeNull()
    expect(after.tag).toBe('Unity')
  })

  it('필터와 정렬을 해도 원본 목록 순서는 바뀌지 않는다', () => {
    const list = makeList()
    new ProjectFilter().selectTag('Unity').changeOrder('oldest').apply(list)
    expect(ids(list.getAll())).toEqual(['a', 'b', 'c', 'd'])
  })

  it('reset은 태그와 정렬을 모두 처음으로 돌린다', () => {
    const filter = new ProjectFilter().selectTag('3D').changeOrder('oldest').reset()
    expect(filter.isDefault()).toBe(true)
  })
})
