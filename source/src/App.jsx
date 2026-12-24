import { profile, highlights, skills, projects, sideProject, career } from './data.js';
import CampaignDemo from './components/CampaignDemo.jsx';
import A11yDemo from './components/A11yDemo.jsx';

const nav = [
  { href: '#about', label: '소개' },
  { href: '#projects', label: '프로젝트' },
  { href: '#demos', label: '데모' },
  { href: '#side', label: '사이드 프로젝트' },
  { href: '#career', label: '경력' },
  { href: '#contact', label: '연락처' },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">본문 바로가기</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top">손지수 <span>Claire Son</span></a>
          <nav aria-label="주요 메뉴">
            <ul className="nav-list">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href}>{n.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <p className="eyebrow">{profile.role}</p>
            <h1 id="hero-title">{profile.headline}</h1>
            <ul className="highlights">
              {highlights.map((h) => (
                <li key={h.label}>
                  <span className="hl-label">{h.label}</span>
                  <span className="hl-value">{h.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="wrap">
            <h2 id="about-title">소개</h2>
            <div className="about-grid">
              <div className="about-text">
                {profile.summary.map((s) => <p key={s}>{s}</p>)}
              </div>
              <dl className="skills">
                {skills.map((g) => (
                  <div key={g.group} className="skill-group">
                    <dt>{g.group}</dt>
                    {g.items.map((i) => <dd key={i}>{i}</dd>)}
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="projects" className="section alt" aria-labelledby="projects-title">
          <div className="wrap">
            <h2 id="projects-title">프로젝트</h2>
            <p className="section-lead">회사 작업물은 공개된 범위의 담당 업무만 적었습니다. 사내 화면과 코드는 싣지 않았습니다.</p>
            <ol className="project-list">
              {projects.map((p) => (
                <li key={p.id} className="project-card">
                  <article aria-labelledby={`${p.id}-title`}>
                    <h3 id={`${p.id}-title`}>{p.title}</h3>
                    <dl className="meta">
                      <div><dt>기간</dt><dd>{p.period}</dd></div>
                      <div><dt>소속</dt><dd>{p.company}</dd></div>
                      <div><dt>역할</dt><dd>{p.role}</dd></div>
                      <div><dt>환경</dt><dd>{p.platform}</dd></div>
                    </dl>
                    <ul className="tasks">
                      {p.tasks.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    {p.note && <p className="note">{p.note}</p>}
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="demos" className="section" aria-labelledby="demos-title">
          <div className="wrap">
            <h2 id="demos-title">재현 데모</h2>
            <p className="section-lead">
              실제 사이트가 닫혀 화면을 보여 드릴 수 없어, 실무에서 반복해 만들던 화면을 회사 코드 없이 AI 코딩 도구로 새로 만들었습니다.
              상품과 문구는 모두 가상입니다.
            </p>
            <CampaignDemo />
            <A11yDemo />
          </div>
        </section>

        <section id="side" className="section alt" aria-labelledby="side-title">
          <div className="wrap">
            <h2 id="side-title">사이드 프로젝트</h2>
            <article className="side-card" aria-labelledby="side-name">
              <div className="side-head">
                <h3 id="side-name">{sideProject.title}</h3>
                <span className="badge">{sideProject.status}</span>
              </div>
              <p className="side-sub">{sideProject.subtitle}</p>
              <p className="side-stack"><span className="sr-only">만든 방식: </span>{sideProject.stack}</p>
              <ul className="tasks">
                {sideProject.points.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <ul className="shots">
                {sideProject.shots.map((sh) => (
                  <li key={sh.src}><img src={sh.src} alt={sh.alt} width="390" height="844" loading="lazy" /></li>
                ))}
              </ul>
              <p className="note">{sideProject.demoNote}</p>
              <div className="side-links">
                <a className="btn-primary" href={sideProject.demo}>체험판 열기<span className="sr-only"> (함께 기록)</span></a>
                <a className="btn-link" href={sideProject.repo}>GitHub 저장소 보기<span className="sr-only"> (together-log)</span></a>
              </div>
            </article>
          </div>
        </section>

        <section id="career" className="section" aria-labelledby="career-title">
          <div className="wrap">
            <h2 id="career-title">경력</h2>
            <ol className="career">
              {career.map((c) => (
                <li key={c.company}>
                  <strong>{c.company}</strong>
                  {c.period && <span className="c-period">{c.period}</span>}
                  <span className="c-role">{c.role}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="wrap">
            <h2 id="contact-title">연락처</h2>
            <ul className="contact-list">
              <li><span>메일</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><span>GitHub</span><a href={profile.github}>github.com/Jisu-Claire-Son</a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>© 2026 손지수. 이 사이트는 AI 코딩 도구(Claude Code)로 만들었습니다.</p>
        </div>
      </footer>
    </>
  );
}
