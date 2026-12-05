import { useEffect, useRef, useState } from 'react'
import {
  profile, stack, about, skills, toolbox, services, experience, portfolio, contact,
} from './data.js'

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'portfolio', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

// Resolves '/images/x.png' against the Vite base path (needed on GitHub Pages).
const asset = (p) => (p ? import.meta.env.BASE_URL + p.replace(/^\//, '') : '')

// "Flutter developer with a *Django* backbone" -> accent italic on the starred words
function Rich({ text }) {
  return text.split('*').map((t, i) => (i % 2 ? <em key={i}>{t}</em> : <span key={i}>{t}</span>))
}

/* ---------------- Icons ---------------- */
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
const I = (children) => <svg viewBox="0 0 24 24" {...base}>{children}</svg>

const Icons = {
  github: I(<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 00-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 00-.1 3.2A4.6 4.6 0 004 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />),
  linkedin: I(<><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.3 1-2 2-2s2 .7 2 2v3" /></>),
  instagram: I(<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" /></>),
  dribbble: I(<><circle cx="12" cy="12" r="8.5" /><path d="M5 9c4 .5 9-.5 12-3.5M8.5 19.5C10 14 13 10.5 19.5 11M9 4c3 3.5 5 8 5.5 15.5" /></>),
  behance: I(<path d="M3 7h5a2.5 2.5 0 010 5H3zM3 12h5.5a2.5 2.5 0 010 5H3zM14 8h6M14 14.5a3 3 0 106 0 3 3 0 00-6 0zm0 0h6" />),
  mail: I(<><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></>),
  phone: I(<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />),
  download: I(<path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 19.5h14" />),
  arrow: I(<path d="M7 17L17 7M8 7h9v9" />),
  chevron: I(<path d="M6 9l6 6 6-6" />),
  pin: I(<><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.5" /></>),
  device: I(<><rect x="7" y="3" width="10" height="18" rx="2.5" /><path d="M11 18h2" /></>),
  layers: I(<><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>),
  plug: I(<path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 01-10 0V7zM12 16v5" />),
  server: I(<><rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><path d="M7 7h.01M7 17h.01" /></>),
  frame: I(<path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3" />),
  sparkles: I(<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" />),
}

function Social() {
  const list = ['github', 'linkedin', 'instagram', 'dribbble', 'behance'].filter((k) => profile.socials[k])
  return (
    <div className="socials">
      {list.map((k) => (
        <a key={k} href={profile.socials[k]} target="_blank" rel="noreferrer" aria-label={k}>{Icons[k]}</a>
      ))}
    </div>
  )
}

/* ---------------- Loader (0 -> 100%) ---------------- */
function Loader({ onDone }) {
  const [percent, setPercent] = useState(0)
  const [hide, setHide] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const id = setInterval(() => setPercent((p) => (p >= 100 ? 100 : p + 1)), 25)
    return () => {
      clearInterval(id)
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (percent < 100) return
    const t1 = setTimeout(() => setHide(true), 300)
    const t2 = setTimeout(onDone, 900)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [percent, onDone])

  return (
    <div className={`loader ${hide ? 'hide' : ''}`} role="status" aria-live="polite">
      <div className="loader-inner">
        <div className="brand big">{profile.logo}<i /></div>
        <div className="loader-num">{percent}<span>%</span></div>
        <div className="loader-bar"><div style={{ width: `${percent}%` }} /></div>
      </div>
    </div>
  )
}

/* ---------------- Scroll progress line ---------------- */
function Progress() {
  const ref = useRef(null)
  useEffect(() => {
    const update = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      const p = max > 0 ? h.scrollTop / max : 0
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <div className="progress"><span ref={ref} /></div>
}

/* ---------------- Navbar ---------------- */
function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#home" className="brand">{profile.logo}<i /></a>
      <nav className={`nav-links ${open ? 'open' : ''}`}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <a href="#contact" className="btn btn-dark nav-cta-m" onClick={() => setOpen(false)}>Let's talk</a>
      </nav>
      <a href="#contact" className="btn btn-dark btn-sm nav-cta">Let's talk</a>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
    </header>
  )
}

/* ---------------- Sections ---------------- */
function Heading({ label, title, subtitle }) {
  return (
    <div className="sec-head reveal">
      <span className="eyebrow">{label}</span>
      <h2><Rich text={title} /></h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

function Hero() {
  const initials = profile.name.split(' ').map((w) => w[0]).join('')
  const cvHref = profile.cv ? asset(profile.cv) : '#contact'
  return (
    <section id="home" className="hero container">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="status-pill glass reveal"><span className="dot" />{profile.status}</div>
          <h1 className="reveal" style={{ '--d': '80ms' }}>
            {profile.headline.before} <em>{profile.headline.accent}</em>
          </h1>
          <p className="lead reveal" style={{ '--d': '160ms' }}>{profile.summary}</p>
          <div className="actions reveal" style={{ '--d': '240ms' }}>
            <a href="#portfolio" className="btn btn-dark">View my work {Icons.arrow}</a>
            <a href={cvHref} {...(profile.cv ? { download: true } : {})} className="btn btn-glass">{Icons.download}Download CV</a>
          </div>
          <div className="reveal" style={{ '--d': '320ms' }}><Social /></div>
        </div>

        <div className="hero-visual reveal from-right" style={{ '--d': '150ms' }}>
          <div className="photo-card glass">
            <div className="photo">
              {profile.photo
                ? <img src={asset(profile.photo)} alt={profile.name} />
                : <span>{initials}</span>}
            </div>
          </div>
          {profile.chips.slice(0, 3).map((c, i) => (
            <div key={c} className={`chip glass c${i + 1}`}><i />{c}</div>
          ))}
        </div>
      </div>

      <div className="stats-strip glass reveal">
        {profile.stats.map((s) => (
          <div key={s.label} className="stat">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Marquee() {
  const list = [...stack, ...stack]
  return (
    <div className="marquee reveal" aria-hidden="true">
      <div className="track">
        {list.map((s, i) => <span key={i}>{s}<i className="sep" /></span>)}
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section container">
      <Heading label="About" title={about.title} subtitle={about.subtitle} />
      <div className="bento">
        <article className="card b7 reveal">
          <span className="card-label">Profile</span>
          <h3><Rich text={about.heading} /></h3>
          <p>{about.text}</p>
        </article>

        <article className="card b5 reveal" style={{ '--d': '100ms' }}>
          <span className="card-label">Based in</span>
          <div className="loc">{Icons.pin}<strong>{about.location}</strong></div>
          <span className="card-label gap">Languages</span>
          <div className="chips">{about.languages.map((l) => <span key={l}>{l}</span>)}</div>
          <span className="card-label gap">Currently</span>
          <div className="now-role"><span className="dot" />{profile.status}</div>
        </article>

        <article className="card b7 reveal">
          <span className="card-label">Skill level</span>
          <div className="bars">
            {skills.map((s) => (
              <div key={s.name} className="bar-row">
                <div className="bar-top"><span>{s.name}</span><span>{s.level}%</span></div>
                <div className="bar"><span style={{ '--w': `${s.level}%` }} /></div>
              </div>
            ))}
          </div>
        </article>

        <article className="card b5 reveal" style={{ '--d': '100ms' }}>
          <span className="card-label">Education</span>
          <ul className="edu">
            {about.education.map((e) => (
              <li key={e.degree}>
                <div>
                  <strong>{e.degree}</strong>
                  <span>{e.school}</span>
                </div>
                <em className="period">{e.period}</em>
              </li>
            ))}
          </ul>
        </article>

        <article className="card b12 reveal">
          <span className="card-label">Toolbox</span>
          <div className="toolbox">
            {toolbox.map((g) => (
              <div key={g.title}>
                <h4>{g.title}</h4>
                <div className="chips">{g.items.map((t) => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section container">
      <Heading label="Services" title={services.title} subtitle={services.subtitle} />
      <div className="svc-grid">
        {services.items.map((s, i) => (
          <article key={s.title} className="card svc reveal" style={{ '--d': `${(i % 3) * 100}ms` }}>
            <div className="svc-top">
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span className="svc-ico">{Icons[s.icon] || Icons.sparkles}</span>
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section container">
      <Heading label="Experience" title={experience.title} subtitle={experience.subtitle} />
      <div className="tl">
        {experience.items.map((it, i) => (
          <article
            key={`${it.company}-${it.period}`}
            className={`tl-item reveal ${i % 2 ? 'from-right' : 'from-left'} ${it.current ? 'current' : ''}`}
            style={{ '--d': `${i * 80}ms` }}
          >
            <span className="tl-dot" aria-hidden="true" />
            <div className="card tl-card">
              <div className="tl-top">
                <span className="period">{it.period}</span>
                {it.current && <span className="now">Current</span>}
              </div>
              <h3>{it.role}</h3>
              <p className="co">{it.company} · {it.location}</p>
              <ul>{it.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Work() {
  const [cat, setCat] = useState('All')
  const list = portfolio.projects.filter((p) => cat === 'All' || p.category === cat)
  return (
    <section id="portfolio" className="section container">
      <Heading label="Portfolio" title={portfolio.title} subtitle={portfolio.subtitle} />
      <div className="tabs reveal">
        {portfolio.categories.map((c) => (
          <button key={c} className={`tab ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="work-grid">
        {list.map((p, i) => (
          <article key={`${p.title}-${cat}`} className="card work reveal" style={{ '--d': `${(i % 2) * 120}ms` }}>
            <div className={`thumb t${i % 3}`}>
              {p.image
                ? <img src={asset(p.image)} alt={p.title} />
                : <span className="ph">{String(i + 1).padStart(2, '0')}</span>}
              <span className="period">{p.period}</span>
            </div>
            <div className="work-body">
              <div className="chips">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="work-foot">
                <span>{p.category}</span>
                {p.link && <a href={p.link} target="_blank" rel="noreferrer">View project {Icons.arrow}</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('')

  // Opens the visitor's email app with the message pre-filled (works on static hosting).
  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    const subject = encodeURIComponent(`Portfolio enquiry from ${f.get('name')}`)
    const body = encodeURIComponent(
      `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\n` +
      `Service: ${f.get('service')}\n\n${f.get('details')}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('Opening your email app...')
    e.target.reset()
  }

  return (
    <section id="contact" className="section container">
      <div className="contact-panel card reveal">
        <div className="contact-info">
          <span className="eyebrow">Contact</span>
          <h2><Rich text={contact.title} /></h2>
          <p>{contact.subtitle}</p>
          <ul className="contact-list">
            <li><span className="ico">{Icons.mail}</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><span className="ico">{Icons.phone}</span><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
            <li><span className="ico">{Icons.pin}</span><span>{about.location}</span></li>
          </ul>
          <Social />
        </div>

        <form className="form" onSubmit={onSubmit}>
          <input name="name" placeholder="Your name" required />
          <input name="email" type="email" placeholder="Your email" required />
          <input name="phone" type="tel" placeholder="Phone number (optional)" />
          <div className="select-wrap">
            <select name="service" defaultValue="">
              <option value="" disabled>Service of interest</option>
              {services.items.map((s) => <option key={s.title}>{s.title}</option>)}
            </select>
            {Icons.chevron}
          </div>
          <textarea name="details" placeholder="Tell me about your project..." rows="5" />
          <button type="submit" className="btn btn-dark">Send message {Icons.arrow}</button>
          {status && <p className="status">{status}</p>}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer container">
      <p>&copy; {new Date().getFullYear()} {profile.name}</p>
      <nav>{NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}</nav>
      <a href="#home" className="to-top">Back to top</a>
    </footer>
  )
}

export default function App() {
  const [active, setActive] = useState('home')
  const [loading, setLoading] = useState(true)

  // Highlight the menu link of the section being viewed
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    NAV.forEach((n) => {
      const el = document.getElementById(n.id)
      el && io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  // Reveal content as it scrolls into view (starts after the loader finishes)
  useEffect(() => {
    if (loading) return
    const pending = () => document.querySelectorAll('.reveal:not(.in)')
    if (!('IntersectionObserver' in window)) {
      pending().forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )
    const watch = () => pending().forEach((el) => io.observe(el))
    watch()
    // also pick up elements added later (e.g. when the portfolio filter changes)
    const mo = new MutationObserver(watch)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [loading])

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <div className="bg" aria-hidden="true">
        <i className="blob b1" /><i className="blob b2" /><i className="blob b3" /><i className="blob b4" />
      </div>
      <Progress />
      <Navbar active={active} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Experience />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
