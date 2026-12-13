import type { ProjectInfo } from './model/Project'

export const github = 'https://github.com/mychan0926'
export const blog = 'https://gameplace.tistory.com/'

export const profileLinks = [
  { label: 'GitHub', href: github, path: 'M8 6 3 12l5 6m8-12 5 6-5 6M14 4l-4 16' },
  { label: '개발 블로그', href: blog, path: 'M5 4h13v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm1 4h9m-9 4h9m-9 4h5' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/myeongchan/', path: 'M5 10v9m0-14v.01M10 19v-9m0 3a4 4 0 0 1 8 0v6' },
  { label: 'Solved.ac', href: 'https://solved.ac/profile/mychan0926', path: 'm12 3 8 4v10l-8 4-8-4V7Zm-4 9 3 3 5-6' },
]

export const projects: ProjectInfo[] = [
  {
    id: 'roguelike',
    title: '2D 정통 로그라이크',
    year: 2026,
    genre: 'Roguelike',
    description: '시드 기반 맵 생성과 저장 기능을 실험한 2D 게임.',
    tags: ['맵 생성', '시드 시스템', '저장'],
    videos: [{ label: '맵 생성 데모', id: 'XqVjtWEf6fI' }, { label: '데모 2', id: 'AI7QxedrC34' }, { label: '데모 3', id: '_LQ8qrrYA_8' }, { label: '데모 4', id: '32U4kwS4WLM' }],
    mapRooms: [7, 8, 15, 16, 17, 22, 23, 24, 30, 31, 37],
  },
  {
    id: 'fps',
    title: '1인칭 FPS',
    year: 2026,
    genre: 'First-person shooter',
    description: '3D와 애니메이션을 적용한 슈터 프로토타입.',
    tags: ['3D', '애니메이션', '1인칭'],
    videos: [{ label: '최종 결과물', id: 'pXuUgRJ-Kd0' }, { label: '중간 결과물', id: '73SCwmoy2EQ' }],
  },
  {
    id: 'survivor',
    title: '뱀서 라이크',
    year: 2026,
    genre: 'Survival action',
    description: 'Unity로 구현한 서바이벌 액션 프로토타입.',
    tags: ['Unity', '프로토타입'],
    videos: [{ label: '플레이 영상', id: 'v-_alUuY4QU' }],
  },
  {
    id: 'melon',
    title: '멜론 게임',
    year: 2025,
    genre: 'Puzzle',
    description: 'GDG on Campus HUFS Unity 스터디 프로젝트.',
    tags: ['Unity', '스터디'],
    videos: [{ label: '플레이 영상', id: 'Z1epywKMp6c' }],
  },
]

export const milestones = [
  { year: '2026–2027', title: 'GDG on Campus HUFS 8기 Core Member' },
  { year: '2026–', title: '대학생 연합 게임제작 동아리 BRIDGE 14기' },
  { year: '2025', title: '제7회 HUFS Code Festival 문제 출제' },
  { year: '2023', title: '제5회 HUFS Code Festival 3등상' },
  { year: '2023.03', title: '한국외국어대학교 컴퓨터공학 입학' },
  { year: '2022', title: '서울 ICT 창의성 경진대회 C언어 알고리즘 마스터 부문 금상' },
]
