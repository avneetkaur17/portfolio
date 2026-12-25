import { useEffect, useState } from 'react'
import { nav, hero, projects, hackathons, experience, about, contact, footer } from './content'

// Links that leave the site open in a new tab
const newTab = { target: '_blank', rel: 'noreferrer' }

function Project({ project, index }) {
  const flipped = index % 2 === 1 // every second panel puts the picture on the left

  const picture = project.image ? (
    <img src={project.image} alt={project.imageAlt} />
  ) : (
    <span>screenshot coming soon</span>
  )

  return (
    <section
      className={`project wrap reveal${flipped ? ' project-flip' : ''}`}
      id={index === 0 ? 'work' : undefined}
    >
      <div className="project-grid">
        <div className="project-text">
          <span className="label">{project.label}</span>
          <h2>{project.title}</h2>
          <p className="lede">{project.lede}</p>

          <dl className="facts">
            {project.facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>

          <ul className="tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          {project.link && (
            <a className="visit" href={project.link} {...newTab}>
              visit website ↗
            </a>
          )}
        </div>

        {/* The picture is only clickable when the project has a live link */}
        {project.link ? (
          <a className="shot" href={project.link} {...newTab}>
            {picture}
          </a>
        ) : (
          <div
            className={`shot${project.image ? '' : ' shot-placeholder'}`}
            role={project.image ? undefined : 'img'}
            aria-label={project.image ? undefined : `${project.imageAlt} coming soon`}
          >
            {picture}
          </div>
        )}
      </div>
    </section>
  )
}

// Fades each section in once, the first time it scrolls into view
function useRevealOnScroll() {
  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// Light/dark theme. index.html already picked the starting theme (saved choice or system setting)
function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  // Until the visitor picks one, follow the system setting if it changes
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => {
      if (!localStorage.getItem('theme')) setTheme(e.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', next)
    setTheme(next)
  }

  return [theme, toggle]
}

function App() {
  useRevealOnScroll()
  const [theme, toggleTheme] = useTheme()

  return (
    <>
      <header className="header wrap">
        <a className="mark" href="#home" aria-label="Avneet Kaur, back to top">AK</a>
        <nav aria-label="Main">
          {nav.map((item) => (
            <a key={item.label} href={item.href} {...(item.external ? newTab : {})}>
              {item.label}
            </a>
          ))}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? 'light' : 'dark'}
          </button>
        </nav>
      </header>

      <main className="wrap" id="home">
        <section className="hero">
          <div className="intro">
            <h1>
              {hero.firstName}
              <br />
              {hero.lastName}
            </h1>
            <p className="intro-copy">{hero.line1}</p>
            <p className="status">{hero.line2}</p>
            <a className="primary" href={hero.button.href}>{hero.button.label}</a>
          </div>
        </section>

        {projects.map((project, index) => (
          <Project key={project.title} project={project} index={index} />
        ))}

        <section className="hackathons reveal" id="hackathons">
          <span className="label">{hackathons.label}</span>
          <h2 className="section-title">{hackathons.heading}</h2>
          <a className="visit" href={hackathons.devpost.href} {...newTab}>
            {hackathons.devpost.label}
          </a>

          {/* Rows are not clickable on purpose: no links, no hover effects */}
          <ol className="hack-list">
            {hackathons.items.map((hack, index) => (
              <li className="hack-row" key={hack.name}>
                <span className="hack-index">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="hack-name">{hack.name}</h3>
                <p className="hack-desc">{hack.description}</p>
                <span className="hack-event">{hack.event}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="experience reveal" id="experience">
          <span className="label">{experience.label}</span>
          <h2 className="section-title">{experience.heading}</h2>

          <ol className="exp-list">
            {experience.items.map((job) => (
              <li className="exp-row" key={job.org}>
                <span className="exp-date">{job.date}</span>
                <div>
                  <h3 className="exp-org">{job.org}</h3>
                  <p className="exp-role">{job.role}</p>
                </div>
                <div className="exp-desc">
                  {job.description && <p>{job.description}</p>}
                  {job.bullets.length > 0 && (
                    <ul className="exp-bullets">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about reveal" id="about">
          <span className="label">{about.label}</span>
          <p className="about-text">{about.text}</p>

          <dl className="skills">
            {about.skills.map((skill) => (
              <div key={skill.group}>
                <dt>{skill.group}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="contact reveal" id="contact">
          <span className="label">{contact.label}</span>
          <h2 className="section-title">{contact.heading}</h2>
          <a className="contact-email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <ul className="contact-links">
            {contact.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} {...(link.href.startsWith('http') ? newTab : {})}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="footer wrap">
        <p>{footer}</p>
      </footer>
    </>
  )
}

export default App
