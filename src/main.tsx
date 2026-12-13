import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { LiquidNavbar, NimbusIcons, type LiquidNavItem } from './components/ui/liquid-glass-navbar'
import { milestones, profileLinks, projects } from './data'
import { Project } from './model/Project'
import { ProjectList } from './model/ProjectList'
import { MapProject, mapCellCount } from './model/MapProject'
import { ProjectFilter } from './model/ProjectFilter'
import './styles.css'

const projectList = new ProjectList()
for (const info of projects) {
  try {
    projectList.add(info.mapRooms ? new MapProject(info, info.mapRooms) : new Project(info))
  } catch (error) {
    console.error(error)
  }
}

const sections = [
  ['intro', '프로필'],
  ['about', '이력'],
  ['work', '프로젝트'],
  ['contact', '연락'],
] as const

const navItems: LiquidNavItem[] = sections.map(([id, label], index) => ({
  href: '#' + id,
  label,
  icon: [NimbusIcons.home, NimbusIcons.user, NimbusIcons.globe, NimbusIcons.plane][index],
  fx: ['glow', 'wave', 'spin', 'pop'][index] as LiquidNavItem['fx'],
}))

function ProjectMap({ project }: { project: Project }) {
  const rooms = project.getMapRooms()
  if (rooms === null) return null

  return (
    <figure className="map-study">
      <div className="map-grid" aria-hidden="true">
        {Array.from({ length: mapCellCount }, (_, cell) => (
          <span key={cell} data-room={rooms.includes(cell) ? '' : undefined} />
        ))}
      </div>
      <figcaption>
        <strong>시드 기반 맵 생성</strong>
        <small>방 배치를 단순화한 개념도</small>
      </figcaption>
    </figure>
  )
}

function App() {
  const [active, setActive] = useState<string>('intro')
  const [filter, setFilter] = useState(new ProjectFilter())
  const shownProjects = filter.apply(projectList)

  useEffect(() => {
    const update = () => {
      const marker = window.innerHeight * 0.4
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
      const current = [...sections].reverse().find(([id]) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= marker
      })
      setActive(atEnd ? 'contact' : current?.[0] ?? 'intro')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const main = mainRef.current
    if (!main || !('IntersectionObserver' in window)) return

    const targets = main.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) entry.target.classList.remove('motion-entered')
        else if (entry.intersectionRatio >= 0.16) entry.target.classList.add('motion-entered')
      }
    }, { threshold: [0, 0.16] })

    targets.forEach(target => observer.observe(target))
    return () => {
      observer.disconnect()
      targets.forEach(target => target.classList.remove('motion-entered'))
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <div className="liquid-rail">
        <LiquidNavbar tone="light" compact items={navItems} active={sections.findIndex(([id]) => id === active)} />
      </div>
      <main id="main" className="shell" ref={mainRef}>
        <section id="intro" className="hero" aria-labelledby="intro-title" data-reveal="profile">
          <div className="hero-copy">
            <h1 id="intro-title">정명찬</h1>
            <p className="hero-description">안녕하세요, 정명찬입니다. 한국외국어대학교에서 컴퓨터공학을 공부하며, 머릿속 아이디어를 직접 플레이할 수 있는 게임으로 만드는 일을 좋아합니다.</p>
          </div>
          <dl className="stack profile-summary" aria-label="프로필 한눈에 보기">
            <div><dt>이름</dt><dd>Jung Myeong Chan</dd></div>
            <div><dt>전공</dt><dd>한국외국어대학교 컴퓨터공학</dd></div>
            <div><dt>관심 분야</dt><dd>게임 클라이언트, 인디 게임</dd></div>
            <div><dt>개발 도구</dt><dd>Unity, C#, C++, Python</dd></div>
          </dl>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <h2 id="about-title">활동과 수상</h2>
          <ul className="milestones" aria-label="주요 활동 및 수상">
            {milestones.map(({ year, title }) => (
              <li key={title} data-reveal="timeline"><span>{year}</span><strong>{title}</strong></li>
            ))}
          </ul>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">프로젝트</h2>
            <div className="project-filter">
              <div className="filter-tags" role="group" aria-label="태그로 보기">
                <button type="button" aria-pressed={filter.tag === null} onClick={() => setFilter(filter.clearTag())}>전체</button>
                {projectList.getTags().map(tag => (
                  <button type="button" key={tag} aria-pressed={filter.tag === tag} onClick={() => setFilter(filter.selectTag(tag))}>{tag}</button>
                ))}
              </div>
              <label>
                정렬
                <select value={filter.order} onChange={event => setFilter(filter.changeOrder(event.target.value))}>
                  <option value="default">기본순</option>
                  <option value="newest">최신순</option>
                  <option value="oldest">오래된순</option>
                </select>
              </label>
            </div>
            <p className="filter-count" aria-live="polite">{projectList.size()}개 중 {shownProjects.length}개</p>
          </div>
          {shownProjects.length === 0 && (
            <p className="empty-message">
              조건에 맞는 프로젝트가 없습니다.
              <button type="button" onClick={() => setFilter(filter.reset())}>전체 보기</button>
            </p>
          )}
          <div className="project-list">
            {shownProjects.map((project) => (
              <article className="project" id={project.id} key={project.id}>
                <div className="project-copy">
                  <p className="eyebrow">{project.label()}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="tags" aria-label="주요 학습 내용">
                    {project.getTags().map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                  <ProjectMap project={project} />
                </div>
                  <div className="video-block" id={project.id + '-demo'}>
                    <div className="video-frame">
                      <iframe src={'https://www.youtube-nocookie.com/embed/' + project.firstVideo().id} title={project.title + ' 데모 영상'} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                    </div>
                    <div className="video-links">
                      {project.getVideos().map((video, index, videos) => (
                        <a className="link-icon" key={video.id} href={'https://www.youtube.com/watch?v=' + video.id} target="_blank" rel="noreferrer" aria-label={project.title + ' ' + video.label + ' (YouTube)'} title={video.label + ' (YouTube)'}>
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                          {videos.length > 1 && <span aria-hidden="true">{index + 1}</span>}
                        </a>
                      ))}
                    </div>
                  </div>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <h2 id="contact-title">연락 및 링크</h2>
          <div className="contact-links" data-reveal="links">
            {profileLinks.map(({ label, href, path }) => (
              <a key={href} className="link-icon" href={href} aria-label={label} title={label}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
              </a>
            ))}
          </div>
        </section>

      </main>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
