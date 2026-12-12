import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation, useParams, useNavigate } from 'react-router-dom'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TextReveal from './components/TextReveal'
import About from './components/About'
import History from './components/History'
import VisionMission from './components/VisionMission'
import Products from './components/Products'
import Architectural from './components/Architectural'
import Automotive from './components/Automotive'
import Security from './components/Security'
import Projects from './components/Projects'
import Clients from './components/Clients'
import IsoStrip from './components/IsoStrip'
import Technology from './components/Technology'
import Career from './components/Career'
import SolutionPage from './components/SolutionPage'
import ProjectsListPage from './components/ProjectsListPage'
import ProjectDetailPage from './components/ProjectDetailPage'
import AutomotiveProductPage from './components/AutomotiveProductPage'
import SecurityPage from './components/SecurityPage'
import QualityCarePage from './components/QualityCarePage'
import Contact from './components/Contact'
import Footer from './components/Footer'
import GlobalParticles from './components/GlobalParticles'

const MARQUEE_ITEMS = [
  'Tempered Glass','Laminated Safety','Bullet Resistant','Acoustic Glass','Double Glazing',
  'Fire Rated','Curved Glass','Façade Systems','Quality Certified','3rd Generation','ACM Cladding',
]

// ─── Route Wrappers ─────────────────────────────────────────────────────────

function SolutionRoute() {
  const { slug } = useParams()
  useEffect(() => { window.scrollTo(0, 0) }, [slug])
  return <><SolutionPage slug={slug} /><Footer /></>
}

function ProjectsRoute() {
  const { category } = useParams()
  useEffect(() => { window.scrollTo(0, 0) }, [category])
  return <ProjectsListPage category={category} />
}

function ProjectDetailRoute() {
  const { category, slug } = useParams()
  useEffect(() => { window.scrollTo(0, 0) }, [slug])
  return <ProjectDetailPage category={category} slug={slug} />
}

function AutoProductRoute() {
  const { slug } = useParams()
  useEffect(() => { window.scrollTo(0, 0) }, [slug])
  return <><AutomotiveProductPage slug={slug} /><Footer /></>
}

// ─── HomePage ────────────────────────────────────────────────────────────────

function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '')
      if (id && id !== 'home') {
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }, 80)
      }
    }
  }, [location.hash])

  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <>
      <Helmet>
        <title>Pakistan Safety Glass Works | Crafting Excellence Since 1969</title>
        <meta name="description" content="PSG manufactures tempered, laminated, and insulated glass for buildings and facades across Pakistan. Family-owned since 1969. Request a quote." />
        <meta property="og:title" content="Pakistan Safety Glass Works | Crafting Excellence Since 1969" />
        <meta property="og:description" content="Pakistan Safety Glass — leading manufacturer of architectural safety glass since 1969. Tempered, laminated, bullet-resistant, fire-rated, and energy-efficient glass." />
        <meta property="og:url" content="https://www.pakistansafetyglass.com.pk/" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://www.pakistansafetyglass.com.pk/" />
      </Helmet>
      <Hero />
      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {doubled.map((item, i) => (
            <div className="marquee-item" key={i}>{item}<span className="marquee-dot" /></div>
          ))}
        </div>
      </div>
      <TextReveal />
      <About />
      <History />
      <VisionMission />
      <Architectural />
      <Automotive />
      <Projects />
      <Clients />
      <IsoStrip />
      <Contact />
      <Footer />
    </>
  )
}

// ─── TechnologyPage ──────────────────────────────────────────────────────────

function TechnologyPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <Helmet>
        <title>Manufacturing Technology | Pakistan Safety Glass</title>
        <meta name="description" content="State-of-the-art tempering, lamination, drilling, and double glaze manufacturing technology at PSG's Korangi, Karachi facility." />
        <link rel="canonical" href="https://www.pakistansafetyglass.com.pk/technology" />
      </Helmet>
      <div style={{ background: 'var(--white)', padding: '140px 0 64px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <a href="/" style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '11px', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--green-600)', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>← Back to Home</a>
          <span className="label" style={{ display: 'block' }}>Manufacturing Process</span>
          <h1 className="heading-xl" style={{ marginTop: '10px' }}>State-of-the-Art<br /><em style={{ fontStyle: 'italic', color: 'var(--green-700)' }}>Technology</em></h1>
          <p className="body-lg" style={{ maxWidth: '560px', marginTop: '20px' }}>Modern machinery and advanced methods — from raw float glass to finished architectural panels.</p>
        </div>
      </div>
      <Technology />
      <Footer />
    </>
  )
}

// ─── CareersPage ─────────────────────────────────────────────────────────────

function CareersPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <Helmet>
        <title>Careers at Pakistan Safety Glass | Join Our Team in Karachi</title>
        <meta name="description" content="Join Pakistan Safety Glass — Karachi's leading glass manufacturer since 1969. Explore career opportunities in manufacturing, sales, and engineering." />
        <link rel="canonical" href="https://www.pakistansafetyglass.com.pk/careers" />
      </Helmet>
      <Career />
      <Footer />
    </>
  )
}

// ─── SecurityPageWrapper ──────────────────────────────────────────────────────

function SecurityPageWrapper() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <Helmet>
        <title>Bullet-Resistant &amp; Fire Safety Glass | Pakistan Safety Glass</title>
        <meta name="description" content="PSG manufactures bullet-resistant, blast-resistant, and fire-rated safety glass for vehicles, buildings, and high-security installations in Pakistan." />
        <link rel="canonical" href="https://www.pakistansafetyglass.com.pk/security" />
      </Helmet>
      <SecurityPage />
      <Footer />
    </>
  )
}

// ─── QualityCareWrapper ───────────────────────────────────────────────────────

function QualityCareWrapper() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <>
      <Helmet>
        <title>Quality Care &amp; ISO Standards | Pakistan Safety Glass</title>
        <meta name="description" content="PSG's quality management system — ISO certifications, testing processes, and manufacturing standards ensuring the highest glass quality since 1969." />
        <link rel="canonical" href="https://www.pakistansafetyglass.com.pk/quality-care" />
      </Helmet>
      <QualityCarePage />
      <Footer />
    </>
  )
}

// ─── 404 Page ─────────────────────────────────────────────────────────────────

function NotFound() {
  const navigate = useNavigate()
  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--sage-bg)', textAlign: 'center', padding: '40px 20px' }}>
      <Helmet><title>Page Not Found | Pakistan Safety Glass</title></Helmet>
      <span className="label">404</span>
      <h1 className="heading-lg" style={{ marginTop: '12px' }}>Page Not Found</h1>
      <p className="body-lg" style={{ marginTop: '16px', color: 'var(--text-light)', maxWidth: '420px' }}>The page you're looking for doesn't exist or has been moved.</p>
      <button className="btn-primary" style={{ marginTop: '32px' }} onClick={() => navigate('/')}>← Back to Home</button>
    </div>
  )
}

// ─── Cursor Effect ────────────────────────────────────────────────────────────

function GlobalEffects() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    if (document.getElementById('cursor-canvas')) return

    const cv = document.createElement('canvas')
    cv.id = 'cursor-canvas'
    cv.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;'
    cv.width = window.innerWidth
    cv.height = window.innerHeight
    document.body.appendChild(cv)
    const ctx = cv.getContext('2d')

    const onResize = () => { cv.width = window.innerWidth; cv.height = window.innerHeight }
    window.addEventListener('resize', onResize)

    let mx = null, my = null
    let prevX = null, prevY = null
    const trail = []
    const drops = []

    const onMove = e => { mx = e.clientX; my = e.clientY }
    const onLeave = () => { mx = null; my = null; prevX = null; prevY = null }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)

    function spawnDrops(x, y, vx, vy) {
      const speed = Math.sqrt(vx * vx + vy * vy)
      const count = Math.floor(speed * 0.9 + 3)
      const moveAngle = Math.atan2(vy, vx)
      const perp = moveAngle + Math.PI / 2
      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * 40
        const along  = (Math.random() - 0.5) * 12
        drops.push({
          x: x + Math.cos(perp) * spread + Math.cos(moveAngle) * along,
          y: y + Math.sin(perp) * spread + Math.sin(moveAngle) * along,
          vx: (Math.random() - 0.5) * 1.8 - vx * 0.06,
          vy: (Math.random() - 0.5) * 1.8 - vy * 0.06,
          r: 4 + Math.random() * 14,
          alpha: 0.06 + Math.random() * 0.05,
          life: 1.0,
          decay: 0.010 + Math.random() * 0.008,
        })
      }
    }

    let raf
    function animate() {
      const W = cv.width, H = cv.height
      ctx.clearRect(0, 0, W, H)
      const now = Date.now()

      if (mx !== null) {
        const vx = prevX !== null ? mx - prevX : 0
        const vy = prevY !== null ? my - prevY : 0
        const speed = Math.sqrt(vx * vx + vy * vy)
        trail.push({ x: mx, y: my, t: now })
        if (trail.length > 80) trail.shift()
        if (speed > 1.2) spawnDrops(mx, my, vx, vy)
        prevX = mx; prevY = my
      }

      if (trail.length > 2) {
        for (let i = 1; i < trail.length; i++) {
          const p = trail[i - 1], c = trail[i]
          const age = (now - c.t) / 600
          if (age >= 1) continue
          const ease = 1 - age * age
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(c.x, c.y)
          ctx.strokeStyle = `rgba(61,107,71,${ease * 0.04})`
          ctx.lineWidth = ease * 28 + 3
          ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke()
        }
        for (let i = 1; i < trail.length; i++) {
          const p = trail[i - 1], c = trail[i]
          const age = (now - c.t) / 300
          if (age >= 1) continue
          const ease = 1 - age * age
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(c.x, c.y)
          ctx.strokeStyle = `rgba(61,107,71,${ease * 0.10})`
          ctx.lineWidth = ease * 4 + 1
          ctx.lineCap = 'round'; ctx.stroke()
        }
      }

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i]
        d.x += d.vx; d.y += d.vy
        d.vy += 0.045; d.vx *= 0.975; d.vy *= 0.975
        d.life -= d.decay; d.r *= 0.993
        if (d.life <= 0 || d.r < 0.5) { drops.splice(i, 1); continue }
        const a = d.alpha * d.life * d.life
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r)
        g.addColorStop(0, `rgba(61,107,71,${a})`)
        g.addColorStop(0.55, `rgba(61,107,71,${a * 0.35})`)
        g.addColorStop(1, 'rgba(61,107,71,0)')
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = g; ctx.fill()
      }

      if (mx !== null) {
        ctx.beginPath(); ctx.arc(mx, my, 3.5, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(61,107,71,0.85)'; ctx.fill()
      }

      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
      cv.remove()
    }
  }, [])
  return null
}

// ─── Global JSON-LD Schema ────────────────────────────────────────────────────

function GlobalSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness', 'ManufacturingBusiness'],
        '@id': 'https://www.pakistansafetyglass.com.pk/#business',
        'name': 'Pakistan Safety Glass',
        'legalName': 'Pakistan Safety Glass Works (Pvt.) Ltd.',
        'alternateName': 'PSG',
        'url': 'https://www.pakistansafetyglass.com.pk/',
        'foundingDate': '1969',
        'description': "Pakistan Safety Glass is Pakistan's leading manufacturer of architectural safety glass — producing tempered, laminated, bullet-resistant, fire-rated, and energy-efficient glass since 1969.",
        'telephone': '+92-21-35042275',
        'email': 'info@pakistansafetyglass.com.pk',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Plot 58, Sector 28, Korangi Industrial Area',
          'addressLocality': 'Karachi',
          'addressRegion': 'Sindh',
          'postalCode': '75180',
          'addressCountry': 'PK',
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': '24.84200',
          'longitude': '67.12500',
        },
        'sameAs': [
          'https://www.facebook.com/PakistanSafetyGlassWorks/',
          'https://www.instagram.com/pakistansafetyglassworks/',
          'https://www.linkedin.com/company/pakistan-safety-glass-works/',
        ],
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.pakistansafetyglass.com.pk/logos/psg-logo-nav.png',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.pakistansafetyglass.com.pk/#website',
        'url': 'https://www.pakistansafetyglass.com.pk/',
        'name': 'Pakistan Safety Glass',
        'publisher': { '@id': 'https://www.pakistansafetyglass.com.pk/#business' },
      },
    ],
  }

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  )
}

// ─── App Root ─────────────────────────────────────────────────────────────────

function AppContent() {
  return (
    <>
      <GlobalEffects />
      <GlobalParticles />
      <GlobalSchema />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/security" element={<SecurityPageWrapper />} />
        <Route path="/quality-care" element={<QualityCareWrapper />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/solutions/:slug" element={<SolutionRoute />} />
        <Route path="/projects/:category" element={<ProjectsRoute />} />
        <Route path="/projects/:category/:slug" element={<ProjectDetailRoute />} />
        <Route path="/automotive/:slug" element={<AutoProductRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  )
}
