import React from 'react'

const certificates = [
  {
    file: 'iso-9001-2015-certificate',
    title: 'ISO 9001:2015',
    issuer: 'Quality Registrar Systems',
    meta: 'Quality Management System · Valid to 30 Aug 2027',
  },
  {
    file: 'guardian-glass-processor-certificate',
    title: 'Guardian Glass — Select Limited Certified Processor',
    issuer: 'Saudi Guardian International Float Glass Co.',
    meta: 'SunGuard Solar, HD, HD Plus & Climaguard Neutral 70 · Cert No. HA220530',
  },
  {
    file: 'saint-gobain-certificate-20190932',
    title: 'Saint-Gobain Certified Processor',
    issuer: 'Saint-Gobain Glass',
    meta: 'SGG ST & ET Series · Cert No. 20190932',
  },
  {
    file: 'saint-gobain-certificate-081502',
    title: 'Saint-Gobain Certified Processor',
    issuer: 'Saint-Gobain Glass',
    meta: 'Cool Lite ST & ET Series · Cert No. 081502',
  },
]

export default function IsoStrip() {
  return (
    <section className="iso-strip" id="certificates">
      <div className="container">
        <div className="iso-text">
          <h3>Quality Care &amp; Certification</h3>
          <p>Committed to providing products &amp; services of excellent quality at economical cost and on-time delivery.</p>
        </div>
        <div className="iso-badge">
          <div className="iso-cert">
            <div className="iso-cert-num">ISO 9001:2015</div>
            <div className="iso-cert-label">Quality Management</div>
          </div>
          <div className="iso-cert">
            <div className="iso-cert-num">QRS</div>
            <div className="iso-cert-label">Certified Registrar</div>
          </div>
        </div>
      </div>

      <div className="container cert-grid">
        {certificates.map((cert) => (
          <a
            key={cert.file}
            className="cert-card"
            href={`/certificates/${cert.file}.pdf`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="cert-thumb">
              <img src={`/certificates/${cert.file}.jpg`} alt={cert.title} loading="lazy" />
            </div>
            <div className="cert-info">
              <span className="cert-issuer">{cert.issuer}</span>
              <h4>{cert.title}</h4>
              <p>{cert.meta}</p>
              <span className="cert-view">View Certificate →</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
