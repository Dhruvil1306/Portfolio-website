import { useEffect, useState } from 'react'
import { profile, services, about, skills, portfolio, contact } from './data.js'

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About me' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact me' },
]

// Resolves '/images/x.png' against the Vite base path (needed on GitHub Pages).
const asset = (p) => (p ? import.meta.env.BASE_URL + p.replace(/^\//, '') : '')

/* ---------------- Icons (simple stand-ins; swap for your Figma exports if you like) ---------------- */
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

const Icons = {
  instagram: (
    <svg viewBox="0 0 24 24" {...stroke}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" /></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" {...stroke}><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.3 1-2 2-2s2 .7 2 2v3" /></svg>
  ),
  dribbble: (
    <svg viewBox="0 0 24 24" {...stroke}><circle cx="12" cy="12" r="8.5" /><path d="M5 9c4 .5 9-.5 12-3.5M8.5 19.5C10 14 13 10.5 19.5 11M9 4c3 3.5 5 8 5.5 15.5" /></svg>
  ),
  behance: (
    <svg viewBox="0 0 24 24" {...stroke}><path d="M3 7h5a2.5 2.5 0 010 5H3zM3 12h5.5a2.5 2.5 0 010 5H3zM14 8h6M14 14.5a3 3 0 106 0 3 3 0 00-6 0zm0 0h6" /></svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" {...stroke}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" {...stroke}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" {...stroke}><path d="M12 4v11M7.5 11L12 15.5 16.5 11M5 19.5h14" /></svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" {...stroke}><path d="M6 9l6 6 6-6" /></svg>
  ),
  users: (
    <svg viewBox="0 0 70 70" fill="none" stroke="#FD6F00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="29" cy="22" r="11" /><path d="M9 56c0-9 9-14 20-14s20 5 20 14" /><path d="M46 12a11 11 0 010 21M53 43c5 2 8 6 8 11" /></svg>
  ),
}

function Social({ small }) {
  const list = ['instagram', 'linkedin', 'dribbble', 'behance']
  return (
    <div className={`socials ${small ? 'small' : ''}`}>
      {list.map((k) => (
        <a key={k} href={profile.socials[k]} target="_blank" rel="noreferrer" aria-label={k}>
          {Icons[k]}
        </a>
      ))}
    </div>
  )
}

function Photo({ src, name, className }) {
  return (
    <div className={`photo-fill ${className || ''}`}>
      {src ? <img src={asset(src)} alt={name} /> : <span className="ph-letter">{name?.charAt(0) || 'P'}</span>}
    </div>
  )
}

/* ---------------- Loader (0 -> 100%) ---------------- */
function Loader({ onDone }) {
  const [percent, setPercent] = useState(0)
  const [hide, setHide] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const id = setInterval(() => {
      setPercent((p) => (p >= 100 ? 100 : p + 1))
    }, 25)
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
        <div className="logo">{profile.logo}</div>
        <div className="loader-num">{percent}<span>%</span></div>
        <div className="loader-bar"><div style={{ width: `${percent}%` }} /></div>
      </div>
    </div>
  )
}

/* ---------------- Sections ---------------- */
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
      <div className="nav-inner">
        <a href="#home" className="logo">{profile.logo}</a>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-sm btn-primary nav-cta-mobile" onClick={() => setOpen(false)}>Hire Me</a>
        </nav>
        <a href="#contact" className="btn btn-sm btn-primary nav-cta">Hire Me</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero container">
      <div className="hero-left">
        <div className="hero-text">
          <p className="hi">{profile.greeting}</p>
          <p className="hero-name">{profile.name}</p>
          <h1 className="hero-role">{profile.role}</h1>
          <Social />
        </div>
        <div className="btn-row">
          <a href="#contact" className="btn btn-primary">Hire Me</a>
          {profile.cv
            ? <a href={asset(profile.cv)} download className="btn btn-outline">Download CV</a>
            : <a href="#contact" className="btn btn-outline">Download CV</a>}
        </div>
        <div className="stats">
          {profile.stats.map((s) => (
            <div key={s.label} className="stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-photo">
        <div className="circle" />
        <Photo src={profile.photo} name={profile.name} className="hero-img" />
      </div>
    </section>
  )
}

function Heading({ title, subtitle }) {
  return (
    <div className="heading">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}

function Services() {
  return (
    <section id="services" className="section container">
      <Heading title={services.title} subtitle={services.subtitle} />
      <div className="services-grid">
        {services.items.map((s, i) => (
          <article key={i} className="service-card">
            <div className="service-top">
              <div className="service-icon">{Icons.users}</div>
              <h3>{s.title}</h3>
            </div>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function SkillRing({ skill }) {
  const r = 60
  const c = 2 * Math.PI * r
  const [on, setOn] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setOn(true), 100)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className="skill">
      <div className="ring">
        <svg viewBox="0 0 130 130">
          <defs>
            <linearGradient id="og" x1="0" y1="0" x2="1" y2="1">
              <stop offset="3%" stopColor="#FD6F00" />
              <stop offset="95%" stopColor="#E46400" />
            </linearGradient>
          </defs>
          <circle cx="65" cy="65" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <circle
            cx="65" cy="65" r={r} fill="none" stroke="url(#og)" strokeWidth="6" strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={on ? c * (1 - skill.level / 100) : c}
            transform="rotate(-90 65 65)"
            style={{ transition: 'stroke-dashoffset 1.4s ease' }}
          />
        </svg>
        <span className="mark">{skill.mark}</span>
      </div>
      <div className="skill-text">
        <p className="pct">{skill.level}%</p>
        <p className="sname">{skill.name}</p>
      </div>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section container">
      <Heading title={about.title} subtitle={about.subtitle} />
      <div className="about-row">
        <div className="about-photo">
          <div className="arch" />
          <Photo src={about.photo || profile.photo} name={profile.name} className="about-img" />
        </div>
        <div className="about-text">
          <p>{about.text}</p>
          {profile.cv
            ? <a href={asset(profile.cv)} download className="btn btn-primary">{Icons.download}Download CV</a>
            : <a href="#contact" className="btn btn-primary">{Icons.download}Download CV</a>}
        </div>
      </div>
      <div className="skills-row">
        {skills.map((s) => <SkillRing key={s.name} skill={s} />)}
      </div>
    </section>
  )
}

function Portfolio() {
  const [cat, setCat] = useState('All')
  const list = portfolio.projects.filter((p) => cat === 'All' || p.category === cat)
  return (
    <section id="portfolio" className="section">
      <div className="container">
        <h2 className="h2-only">{portfolio.title}</h2>
        <div className="tabs">
          {portfolio.categories.map((c) => (
            <button key={c} className={`tab ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="container">
        <div className="work-grid">
          {list.map((p, i) => (
            <article key={`${p.category}-${i}`} className="work">
              <div className="work-img">
                {p.image ? <img src={asset(p.image)} alt={p.title} /> : <span>{p.category}</span>}
              </div>
              <div className="work-bar">
                <p>{p.title}</p>
                <p className="cat">{p.category}</p>
              </div>
            </article>
          ))}
        </div>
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
      `Service: ${f.get('service')}\nTimeline: ${f.get('timeline')}\n\n${f.get('details')}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('Opening your email app...')
    e.target.reset()
  }

  return (
    <section id="contact" className="section container narrow">
      <Heading title={contact.title} subtitle={contact.subtitle} />
      <form className="form" onSubmit={onSubmit}>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="phone" type="tel" placeholder="Phone Number" />
        <div className="select-wrap">
          <select name="service" defaultValue="">
            <option value="" disabled>Service of Interest</option>
            {[...new Set(services.items.map((s) => s.title))].map((t) => <option key={t}>{t}</option>)}
          </select>
          {Icons.arrow}
        </div>
        <input name="timeline" placeholder="Timeline" />
        <textarea name="details" placeholder="Project Details..." rows="5" />
        <div className="form-actions">
          {status && <span className="status">{status}</span>}
          <button type="submit" className="btn btn-outline">Send</button>
        </div>
      </form>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="logo">{profile.logo}</div>
        <nav className="footer-links">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
        <Social small />
        <div className="footer-contact">
          <a href={`mailto:${profile.email}`}>{Icons.mail}{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{Icons.phone}{profile.phone}</a>
        </div>
        <p className="credit">Designed by {profile.name} {profile.role}</p>
      </div>
    </footer>
  )
}

export default function App() {
  const [active, setActive] = useState('home')
  const [loading, setLoading] = useState(true)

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

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <div className="glow" aria-hidden="true" />
      <Navbar active={active} />
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
