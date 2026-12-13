import { Project, type ProjectInfo } from './Project'

export const mapCellCount = 42

export class MapProject extends Project {
  private rooms: number[]

  constructor(info: ProjectInfo, rooms: number[]) {
    super(info)
    if (rooms.length === 0) throw new Error('맵에 방이 하나 이상 필요합니다')
    for (const room of rooms) {
      if (!Number.isInteger(room) || room < 0 || room >= mapCellCount) {
        throw new Error('맵 칸 번호가 범위를 벗어났습니다: ' + room)
      }
    }
    this.rooms = [...rooms]
  }

  override getMapRooms() {
    return [...this.rooms]
  }
}
