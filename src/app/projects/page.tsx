import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Portfolio | Zuhaib — Full Stack Developer & AI Automation Engineer',
  description: 'View the complete portfolio of web applications, AI chatbots, and software solutions built by Zuhaib.',
};

const allProjects = [
  {
    title: 'London Beauties',
    category: 'E Commerce Platform',
    desc: 'Premium cosmetic purchasing experience with optimal load speeds.',
    link: 'https://london-beauties.vercel.app/',
    image: '/projects/london.png'
  },
  {
    title: 'Silo Restaurant',
    category: 'Fine Dining Booking',
    desc: 'Bespoke restaurant landing page featuring elegant animations.',
    link: 'https://silo-restaurant.vercel.app/',
    image: '/projects/silo.png'
  },
  {
    title: 'Real Estate Builders',
    category: 'Corporate Catalog',
    desc: 'Robust enterprise portal showcasing construction project logic.',
    link: 'https://realstate-builders.vercel.app/',
    image: '/projects/realstate.png'
  },
  {
    title: 'Miss PA Social',
    category: 'Digital Agency',
    desc: 'Clean corporate presence for a digital marketing organization.',
    link: 'https://misspasocial.vercel.app/',
    image: '/projects/misspa.png'
  },
  {
    title: 'Rheinhotel Schulz Flax',
    category: 'Hospitality',
    desc: 'Elegant hotel interface emphasizing direct room bookings.',
    link: 'https://rheinhotel-schulz-flax.vercel.app/',
    image: '/projects/hotel.png'
  },
  {
    title: 'CSSS Website',
    category: 'Organization Portal',
    desc: 'Structured information portal for a complex group structure.',
    link: 'https://csss-website.vercel.app/',
    image: '/projects/csss.png'
  },
  {
    title: 'Barasti Restaurant',
    category: 'Food Delivery',
    desc: 'Vibrant online menu and ordering logic for food consumers.',
    link: 'https://barasti-restaurant.vercel.app/',
    image: '/projects/barasti.png'
  },
  {
    title: 'Charmed Content Studio',
    category: 'Creative Portfolio',
    desc: 'Modern aesthetic portfolio built for media content creators.',
    link: 'https://charmedcontentstudio.vercel.app/',
    image: '/projects/charmed.png'
  }
];

export default function ProjectsPage() {

  return (
    <main style={{ background: '#020010', minHeight: '100vh', paddingTop: '120px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px 80px' }}>
        <Link
          href="/#projects"
          className="back-link"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
            fontSize: '13px', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '0.1em', marginBottom: '40px', transition: 'color 0.2s'
          }}
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '24px' }}>
          Complete <span className="text-gradient">Portfolio</span>
        </h1>
        <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.5)', maxWidth: '600px', lineHeight: 1.7, marginBottom: '80px' }}>
          An extensive collection of applications and interfaces crafted with exceptional attention to detail.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '48px' }}>
          {allProjects.map((p) => (
            <div key={p.title} className="project-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)', aspectRatio: '16/10', marginBottom: '24px' }}>
                <Image src={p.image} alt={p.title} fill style={{ objectFit: 'cover', transition: 'transform 0.6s ease, opacity 0.6s ease' }} className="project-img" />
                <div className="project-overlay" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', opacity: 0, transition: 'opacity 0.4s' }}>
                  <Link href={p.link} target="_blank" rel="noreferrer" className="external-link" style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', textDecoration: 'none', transition: 'background 0.2s' }}>
                    <ExternalLink size={24} />
                  </Link>
                </div>
              </div>
              <span style={{ color: '#a78bfa', fontSize: '11px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{p.category}</span>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', margin: '8px 0 10px' }}>{p.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', fontWeight: 400, lineHeight: 1.65 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        .back-link:hover { color: #fff !important; }
        .external-link:hover { background: rgba(255,255,255,0.2) !important; }
        .project-card:hover .project-img { transform: scale(1.08); opacity: 0.3; }
        .project-card:hover .project-overlay { opacity: 1 !important; }
      `}</style>
    </main>
  );
}
