import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ProjectInfo } from './Project'
import { ProjectFilter } from './ProjectFilter'
import { loadProjects } from './loadProjects'
import { projects } from '../data'

const newProject: ProjectInfo = {
  id: 'new',
  title: '새 프로젝트',
  year: 2027,
  genre: 'Platformer',
  description: '',
  tags: ['Unity', 'Godot'],
  videos: [{ label: '플레이 영상', id: 'n' }],
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('loadProjects', () => {
  it('실제 포트폴리오 데이터가 모두 규칙을 통과한다', () => {
    expect(loadProjects(projects).size()).toBe(projects.length)
  })

  it('맵 정보가 있는 프로젝트만 맵을 가진다', () => {
    const rooms = loadProjects(projects).getAll().map(project => project.getMapRooms() !== null)
    expect(rooms).toEqual([true, false, false, false])
  })

  it('새 프로젝트를 데이터에 추가하면 태그와 필터, 정렬에 같이 반영된다', () => {
    const list = loadProjects([...projects, newProject])
    expect(list.size()).toBe(projects.length + 1)
    expect(list.getTags()).toContain('Godot')

    const godot = new ProjectFilter().selectTag('Godot').apply(list)
    expect(godot.map(project => project.id)).toEqual(['new'])

    const unity = new ProjectFilter().selectTag('Unity').apply(list)
    expect(unity.map(project => project.id)).toContain('new')

    const newest = new ProjectFilter().changeOrder('newest').apply(list)
    expect(newest[0].id).toBe('new')
  })

  it('잘못된 프로젝트는 빼고 나머지는 그대로 불러온다', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const list = loadProjects([...projects, { ...newProject, videos: [] }])
    expect(list.size()).toBe(projects.length)
    expect(error).toHaveBeenCalledTimes(1)
  })

  it('id가 겹치는 프로젝트는 처음 것만 남는다', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const list = loadProjects([...projects, { ...newProject, id: 'fps' }])
    expect(list.size()).toBe(projects.length)
    expect(list.getAll().find(project => project.id === 'fps')?.title).toBe('1인칭 FPS')
  })
})
