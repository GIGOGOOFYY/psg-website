import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'

function SupplierLogo({ s }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="hw-brand-item">
      {!failed
        ? <img src={s.img} alt={s.name} onError={() => setFailed(true)} />
        : <span className="hw-brand-fallback">{s.name}</span>
      }
    </div>
  )
}

const productData = {
  'saif-lam': {
    num: '01',
    brand: 'Saif',
    suffix: 'LAM',
    type: 'Laminated Glass',
    bgWord: 'LAM',
    tagline: 'Safety, Silence & Protection',
    desc: 'Saif Lam is PSG\'s premium laminated glass — bonding two or more glass layers with a PVB interlayer so glass holds together on impact, eliminating dangerous shards. Used across automotive windscreens, architectural facades, skylights, and security glazing. Where additional safety and impact resistance is required, SGP (ionoplast) interlayers are used instead — offering roughly 5× the tear strength and up to 100× the stiffness of standard PVB.',
    features: [
      { label: 'Safety', value: 'Holds together on impact — stays intact and keeps providing a measure of protection until the broken pane is replaced' },
      { label: 'Acoustic', value: 'PVB interlayer reduces road and wind noise by up to 15dB' },
      { label: 'UV Protection', value: 'Blocks 99% of UV radiation, protecting occupants and interiors' },
      { label: 'Optical Clarity', value: 'High-clarity float glass base for undistorted vision' },
      { label: 'Fire Behavior', value: 'Not fire-rated, but resists disintegration far longer than annealed glass — confining fire and buying extra time for evacuation' },
      { label: 'Base Glass Options', value: 'Available with annealed, tempered, heat-strengthened, tinted, ceramic-coated, reflective, or Low-E base glass' },
      { label: 'Field Workability', value: 'Laminate made with annealed glass can still be cut, drilled, or notched on site — unlike tempered glass' },
      { label: 'Customisation', value: 'Available tinted, solar-control, or with embedded antenna' },
    ],
    specs: [
      { label: 'Construction', value: 'Float Glass + PVB Interlayer' },
      { label: 'Standard', value: 'ECE R43 / ANSI Z26.1 / BS EN ISO 12543 / BS 6206 / ANSI Z97' },
      { label: 'Thickness Range', value: '6.38 mm – 90 mm' },
      { label: 'Interlayer', value: '0.38 mm – 2.28 mm PVB' },
      { label: 'Min Size', value: '150 mm × 150 mm' },
      { label: 'Max Size', value: '2134 mm × 3657 mm' },
    ],
    applications: [
      {
        sector: 'Automotive',
        icon: '🚗',
        uses: ['Windscreens', 'Sunroofs', 'Side Windows', 'Panoramic Roofs'],
      },
      {
        sector: 'Architectural',
        icon: '🏢',
        uses: ['Skylights', 'Glass Facades', 'Curtain Walls', 'Overhead Glazing'],
      },
      {
        sector: 'Security & Safety',
        icon: '🛡',
        uses: ['Bullet-Resistant Glazing', 'Safety Partitions', 'Blast-Resistant Glass', 'Anti-Intrusion Panels'],
      },
    ],
    suppliers: [
      { name: 'Eastman (Saflex)', img: '/logos/pvb/eastman.png' },
      { name: 'Kuraray (Trosifol)', img: '/logos/pvb/kuraray.png' },
      { name: 'Sekisui', img: '/logos/pvb/sekisui.png' },
      { name: 'Chang Chun', img: '/logos/pvb/changchun.png' },
      { name: 'DuPont (SentryGlas)', img: '/logos/pvb/dupont.png' },
    ],
  },
  'saif-curve': {
    num: '02',
    brand: 'Saif',
    suffix: 'CURVE',
    type: 'Bend Tempered Glass',
    bgWord: 'CURVE',
    tagline: 'Precision Curves, Modern Design',
    desc: 'Saif Curve is PSG\'s bend-tempered glass — shaped under precise heat forming to match exact curvatures, then thermally tempered for 4–5× the strength of ordinary glass. Used in curved automotive glazing and bold architectural forms.',
    features: [
      { label: 'Precision Forming', value: 'Computer-controlled bending for exact curvature match' },
      { label: 'Thermal Strength', value: 'Carries all the properties of flat tempered safety glass — 4–5× stronger than annealed glass after tempering' },
      { label: 'Safe Breakage', value: 'Shatters into small, blunt granules — not sharp shards' },
      { label: 'Aerodynamics', value: 'Smooth curves reduce drag and wind noise' },
      { label: 'Optical Quality', value: 'Distortion-free viewing across the curved surface' },
    ],
    specs: [
      { label: 'Process', value: 'Hot-Bending + Thermal Tempering' },
      { label: 'Standard', value: 'ECE R43 / EN 12150' },
      { label: 'Thickness Range', value: '4 mm – 12 mm' },
      { label: 'Min Radius', value: 'R 1,000 mm' },
      { label: 'Max Radius', value: 'R 10,000 mm' },
      { label: 'Min Size', value: '100 mm × 300 mm' },
      { label: 'Max Size', value: '2440 mm × 4876 mm' },
    ],
    applications: [
      {
        sector: 'Automotive',
        icon: '🚗',
        uses: ['Rear Windscreens', 'Quarter Glass', 'Vent Glass', 'Panoramic Rooflines'],
      },
      {
        sector: 'Architectural',
        icon: '🏢',
        uses: ['Curved Facades', 'Barrel Vault Skylights', 'Curved Balustrades', 'Feature Walls', 'Building Corners'],
      },
      {
        sector: 'Retail & Interior',
        icon: '🏬',
        uses: ['Curved Shower Screens', 'Display Windows', 'Display Showcases'],
      },
    ],
  },
  'saif-tough': {
    num: '03',
    brand: 'Saif',
    suffix: 'TOUGH',
    type: 'Tempered Glass',
    bgWord: 'TOUGH',
    tagline: 'Strength Under Stress',
    desc: 'Saif Tough is PSG\'s thermally tempered glass — the most versatile glass in our range. Rapid heating and cooling induces compressive surface stress giving 4–5× the impact resistance of standard glass. Used across automotive, architectural, and interior applications.',
    features: [
      { label: 'Impact Resistance', value: '4–5× stronger than standard glass under mechanical stress — withstands fracture at roughly 60 ft/s impact velocity vs 30 ft/s for annealed glass' },
      { label: 'Breaking Strength', value: 'Typical breaking stress of ~25,000 psi, more than 4× that of annealed glass (~6,000 psi) of the same thickness' },
      { label: 'Thermal Stability', value: 'Withstands temperature gradients of up to 150K across the pane (vs 40K for annealed) and continuous service temperatures of 200–300°C' },
      { label: 'Safe Breakage', value: 'Disintegrates into small granular pieces on failure' },
      { label: 'Edge Strength', value: 'Polished and seamed edges for superior edge durability' },
      { label: 'Finishes Available', value: 'Clear, tinted, reflective, and Low-E coated options' },
      { label: 'Versatile', value: 'Used across automotive, architectural, and interior applications' },
    ],
    specs: [
      { label: 'Process', value: 'Thermal Tempering' },
      { label: 'Standard', value: 'ECE R43 / EN 12150 / BS 6206' },
      { label: 'Thickness Range', value: '4 mm – 12 mm' },
      { label: 'Surface Stress', value: '≥ 90 MPa (fully tempered)' },
      { label: 'Min Size', value: '100 mm × 300 mm' },
      { label: 'Max Size', value: '2440 mm × 4876 mm' },
    ],
    applications: [
      {
        sector: 'Automotive',
        icon: '🚗',
        uses: ['Side Windows', 'Rear Windows', 'Vent Glass', 'Sunroofs'],
      },
      {
        sector: 'Architectural',
        icon: '🏢',
        uses: ['Shop Fronts', 'Glass Facades', 'Curtain Walls', 'Skylights'],
      },
      {
        sector: 'Interior Solutions',
        icon: '🪟',
        uses: ['Shower Enclosures', 'Glass Railings', 'Office Partitions', 'Glass Furniture'],
      },
    ],
  },
  'saif-cool': {
    num: '04',
    brand: 'Saif',
    suffix: 'COOL',
    type: 'Double Glaze Glass',
    bgWord: 'COOL',
    tagline: 'Efficiency, Silence & Comfort',
    desc: 'Saif Cool is PSG\'s double glazed insulating glass unit (IGU) — two panes of glass sealed with a dehydrated air or argon-filled spacer. Engineered to cut heat transfer, reduce noise, and lower energy consumption across commercial and residential buildings.',
    features: [
      { label: 'Thermal Insulation', value: 'Low U-values reduce heat gain and loss — ideal for Pakistan\'s extreme climate' },
      { label: 'Solar Control', value: 'Sun-Guard Solar glazing cuts visible light transmission to 18% and solar heat gain (SHGC) to 0.20 — ideal for high solar-exposure facades' },
      { label: 'Acoustic Control', value: 'Air or argon gap gives high resistance to sound transmission' },
      { label: 'Energy Saving', value: 'Reduces air-conditioning load and operating costs in commercial buildings' },
      { label: 'Anti-Condensation', value: 'Inner pane stays at room temperature, preventing surface condensation and dew formation' },
      { label: 'Customisable', value: 'Available with Low-E coatings, tinted glass, or laminated inner pane' },
    ],
    specs: [
      { label: 'Construction', value: '4mm–12mm Glass + Spacer + 4mm–12mm Glass' },
      { label: 'Air Gap', value: '6 mm, 9 mm, or 12 mm spacer' },
      { label: 'Gap Fill', value: 'Dehydrated Air or Argon' },
      { label: 'U-Value', value: '0.41 – 0.48 W/m²K (clear to solar-control IGU)' },
      { label: 'Standard', value: 'EN 1279 / BS 5713' },
    ],
    applications: [
      {
        sector: 'Architectural',
        icon: '🏢',
        uses: ['Curtain Wall Facades', 'Commercial Windows', 'Skylights', 'Conservatories'],
      },
      {
        sector: 'Residential',
        icon: '🏠',
        uses: ['Aluminum Windows & Doors', 'UPVC Windows', 'Sliding Doors', 'Bedroom Windows'],
      },
    ],
  },
}

const seoData = {
  'saif-lam': {
    title: 'Laminated Glass Pakistan | Saif Lam — PSG',
    description: 'Saif Lam laminated safety glass by PSG — PVB-interlayer glass for windscreens, facades & security glazing in Pakistan. Request a quote.',
  },
  'saif-curve': {
    title: 'Curved Tempered Glass Pakistan | Saif Curve — PSG',
    description: 'Saif Curve bent tempered glass by PSG — precision-curved safety glass for facades and automotive use across Pakistan. Request a quote.',
  },
  'saif-tough': {
    title: 'Tempered Safety Glass Pakistan | Saif Tough — PSG',
    description: 'Saif Tough tempered safety glass by PSG — 4-5x stronger than annealed glass, for facades, doors & automotive in Pakistan. Request a quote.',
  },
  'saif-cool': {
    title: 'Double Glazed Insulating Glass Pakistan | Saif Cool — PSG',
    description: 'Saif Cool double-glazed insulating glass units (IGU) by PSG — energy-efficient glazing for buildings across Pakistan. Request a quote.',
  },
}

export default function AutomotiveProductPage({ slug }) {
  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  const p = productData[slug]
  if (!p) return (
    <div style={{ padding: '160px 0 80px', textAlign: 'center' }}>
      <p>Product not found.</p>
      <a href="/">← Back</a>
    </div>
  )

  const seo = seoData[slug]
  const canonical = `https://www.pakistansafetyglass.com.pk/automotive/${slug}`
  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${p.brand} ${p.suffix}`,
    description: p.desc,
    brand: { '@type': 'Brand', name: 'Pakistan Safety Glass' },
    manufacturer: { '@id': 'https://www.pakistansafetyglass.com.pk/#business' },
    material: p.specs.find(s => s.label === 'Construction')?.value || 'Safety Glass',
    category: p.type,
    url: canonical,
    offers: { '@type': 'Offer', priceCurrency: 'PKR', availability: 'https://schema.org/InStock', url: canonical },
  }

  return (
    <>
      {seo && (
        <Helmet>
          <title>{seo.title}</title>
          <meta name="description" content={seo.description} />
          <meta property="og:title" content={seo.title} />
          <meta property="og:description" content={seo.description} />
          <meta property="og:url" content={canonical} />
          <meta property="og:type" content="product" />
          <link rel="canonical" href={canonical} />
          <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
        </Helmet>
      )}
      {/* Hero */}
      <div className="auto-prod-hero">
        <div className="container">
          <a className="auto-prod-back" href="/#automotive">← Saif Glass Products</a>
          <span className="label" style={{ display: 'block', marginTop: '16px' }}>{p.type}</span>
          <h1 className="heading-lg auto-prod-hero-title" style={{ marginTop: '8px' }}>
            {p.brand}{' '}
            <span className="auto-prod-suffix" aria-hidden="true">
              {p.suffix.split('').map((ch, i) => <span className="bg-letter" key={i}>{ch}</span>)}
            </span>
          </h1>
          <p className="auto-prod-tagline" style={{ marginTop: '8px' }}>{p.tagline}</p>
        </div>
      </div>

      {/* Body */}
      <div className="auto-prod-body">
        <div className="container">

          {/* Description + Specs side by side */}
          <div className="auto-prod-grid">
            <div className="auto-prod-left">
              <span className="label">Overview</span>
              <p className="body-lg" style={{ marginTop: '16px' }}>{p.desc}</p>

              <div className="auto-prod-features">
                {p.features.map(f => (
                  <div className="auto-prod-feature" key={f.label}>
                    <span className="auto-prod-feat-label">{f.label}</span>
                    <span className="auto-prod-feat-value">{f.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="auto-prod-right">
              <span className="label">Technical Specifications</span>
              <div className="auto-prod-specs">
                {p.specs.map(s => (
                  <div className="auto-prod-spec-row" key={s.label}>
                    <span className="auto-prod-spec-label">{s.label}</span>
                    <span className="auto-prod-spec-value">{s.value}</span>
                  </div>
                ))}
              </div>
              <div className="auto-prod-cta">
                <a href="/#contact" className="btn-primary">Request a Quote</a>
              </div>
            </div>
          </div>

          {/* PVB Supplier Marquee — Saif Lam only */}
          {p.suppliers && p.suppliers.length > 0 && (
            <div className="hw-brands-strip" style={{ background: 'var(--sage-bg)', marginBottom: '0' }}>
              <div style={{ marginBottom: '16px' }}>
                <span className="label">PVB Brands</span>
              </div>
              <div className="hw-marquee-wrap sage">
                <div className="hw-marquee-track">
                  {[...p.suppliers, ...p.suppliers].map((s, i) => (
                    <SupplierLogo key={i} s={s} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Applications */}
          <div className="auto-prod-apps-section">
            <span className="label">Where We Use It</span>
            <div className="auto-prod-apps-grid">
              {p.applications.map(app => (
                <div className="auto-prod-app-card" key={app.sector}>
                  <div className="auto-prod-app-header">
                    <h4 className="auto-prod-app-sector">{app.sector}</h4>
                  </div>
                  <ul className="auto-prod-app-list">
                    {app.uses.map(u => (
                      <li key={u}>
                        <span className="auto-prod-app-dot" />
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Other products */}
          <div className="auto-prod-others">
            <span className="label">Other Products</span>
            <div className="auto-prod-others-row">
              {Object.entries(productData).filter(([s]) => s !== slug).map(([s, op]) => (
                <a className="auto-prod-other-card" href={`/automotive/${s}`} key={s}>
                  <span className="auto-step-num">{op.num}</span>
                  <h4 className="auto-step-brand">{op.brand} {op.suffix}</h4>
                  <span className="auto-step-type">{op.type}</span>
                  <span className="auto-prod-other-arrow">→</span>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
