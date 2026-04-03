'use client';

import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    title: 'London Beauties',
    category: 'E Commerce',
    desc: 'A premium cosmetics and beauty platform designed for optimal conversion rates and exceptional browsing experiences.',
    image: '/projects/london.png',
    tech: ['React', 'Next Software', 'Payment Gateways'],
    link: 'https://london-beauties.vercel.app/'
  },
  {
    title: 'Silo Restaurant',
    category: 'Hospitality',
    desc: 'An immersive digital presentation for a fine dining restaurant emphasizing visual elegance and seamless reservations.',
    image: '/projects/silo.png',
    tech: ['Animations', 'Frontend logic', 'Booking Systems'],
    link: 'https://silo-restaurant.vercel.app/'
  },
  {
    title: 'Real Estate Builders',
    category: 'Corporate',
    desc: 'A robust property catalog application engineered to handle massive data sets while maintaining lightning fast load speeds.',
    image: '/projects/realstate.png',
    tech: ['Database architecture', 'Filtering algorithms', 'Client Portals'],
    link: 'https://realstate-builders.vercel.app/'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section" style={{ background: '#020010', position: 'relative' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', marginBottom: '80px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span style={{ color: '#6366f1', fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Portfolio</span>
            <h2 className="text-gradient" style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)', fontWeight: 900, lineHeight: 0.95, marginTop: '12px', letterSpacing: '-0.04em', fontStyle: 'italic' }}>
              Selected works.
            </h2>
          </motion.div>
          
          <Link
            href="/projects"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '12px 24px', borderRadius: '100px',
              background: 'rgba(255,255,255,0.05)', color: '#fff',
              fontSize: '13px', fontWeight: 700, textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.1)',
              transition: 'background 0.2s', textTransform: 'uppercase', letterSpacing: '0.05em'
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
          >
            View Full Portfolio
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Changed minmax width from 380px to 300px to allow 3 cards to fit in a row on standard laptop screens */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          {projects.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', aspectRatio: '16/10' }}
                className="project-card">

                <Image src={p.image} alt={p.title} fill style={{ objectFit: 'cover', transition: 'transform 0.6s ease, opacity 0.6s ease' }} className="project-img" />
                <div className="project-overlay" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', opacity: 0, transition: 'opacity 0.4s' }}>
                  <Link href={p.link} target="_blank" rel="noreferrer" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textDecoration: 'none', transition: 'background 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.2)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                  >
                    <ExternalLink size={24} />
                  </Link>
                </div>
                <div style={{ position: 'absolute', top: '20px', left: '20px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {p.tech.slice(0, 3).map(t => (
                    <span key={t} style={{ padding: '6px 14px', borderRadius: '100px', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{ marginTop: '24px' }}>
                <span style={{ color: '#a78bfa', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{p.category}</span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '8px 0 10px' }}>{p.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px', fontWeight: 400, lineHeight: 1.65 }}>{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .project-card:hover .project-img { transform: scale(1.08); opacity: 0.3; }
        .project-card:hover .project-overlay { opacity: 1 !important; }
      `}</style>
    </section>
  );
}
