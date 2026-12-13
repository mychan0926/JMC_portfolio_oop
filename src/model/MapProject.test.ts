import { describe, expect, it } from 'vitest'
import { Project, type ProjectInfo } from './Project'
import { MapProject } from './MapProject'
import { ProjectList } from './ProjectList'
import { projects } from '../data'

const info: ProjectInfo = {
  id: 'map',
  title: '맵 게임',
  year: 2026,
  genre: 'Roguelike',
  description: '',
  tags: [],
  videos: [{ label: '영상', id: 'm' }],
}

describe('MapProject', () => {
  it('방 위치를 복사해서 돌려준다', () => {
    const project = new MapProject(info, [1, 2])
    project.getMapRooms().push(3)
    expect(project.getMapRooms()).toEqual([1, 2])
  })

  it('맵 범위를 벗어난 칸은 거부한다', () => {
    expect(() => new MapProject(info, [1, 42])).toThrow('범위')
    expect(() => new MapProject(info, [-1])).toThrow('범위')
  })

  it('방이 없으면 거부한다', () => {
    expect(() => new MapProject(info, [])).toThrow('방')
  })

  it('부모 클래스의 규칙도 그대로 지킨다', () => {
    expect(() => new MapProject({ ...info, title: '' }, [1])).toThrow('제목')
  })

  it('Project로 다뤄도 MapProject의 getMapRooms가 호출된다', () => {
    const list = new ProjectList()
    list.add(new Project({ ...info, id: 'normal' }))
    list.add(new MapProject(info, [5]))
    const rooms = list.getAll().map(project => project.getMapRooms())
    expect(rooms).toEqual([null, [5]])
  })
})

describe('data.ts', () => {
  it('실제 포트폴리오 데이터가 모두 규칙을 통과한다', () => {
    const list = new ProjectList()
    for (const item of projects) {
      list.add(item.mapRooms ? new MapProject(item, item.mapRooms) : new Project(item))
    }
    expect(list.size()).toBe(projects.length)
  })
})
