'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'Home',     href: '#home'     },
  { label: 'About',    href: '#about'    },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Tech',     href: '#tech'     },
  { label: 'Contact',  href: '#contact'  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header
      style={{
        position:   'fixed',
        top:         0,
        left:        0,
        right:       0,
        zIndex:      1000,
        height:      scrolled ? '68px' : '88px',
        transition:  'height 0.3s ease, background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease',
        background:  scrolled ? 'rgba(2,0,16,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
      }}
    >
      {/* Inner row */}
      <div
        style={{
          maxWidth:       '1280px',
          margin:         '0 auto',
          padding:        '0 32px',
          height:         '100%',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          gap:            '24px',
        }}
      >
        {/* ── Logo ── */}
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}
        >
          <span
            style={{
              width: '36px', height: '36px',
              borderRadius: '10px',
              background: '#a78bfa',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#020010', fontWeight: 900, fontSize: '18px', lineHeight: 1,
              boxShadow: '0 0 18px rgba(167,139,250,0.45)',
              flexShrink: 0,
            }}
          >
            Z
          </span>
          <span style={{ color: '#fff', fontWeight: 900, fontSize: '20px', letterSpacing: '-0.04em' }}>
            ZUHAIB
          </span>
        </Link>

        {/* ── Desktop nav links ── */}
        <nav style={{ display: 'none' }} className="desktop-nav">
          {LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              style={{
                color: 'rgba(255,255,255,0.55)',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* ── Desktop CTA ── */}
        <Link
          href="#contact"
          className="desktop-cta"
          style={{
            display:         'none',
            alignItems:      'center',
            justifyContent:  'center',
            height:          '42px',
            padding:         '0 28px',
            borderRadius:    '100px',
            background:      '#a78bfa',
            color:           '#020010',
            fontSize:        '13px',
            fontWeight:      900,
            textDecoration:  'none',
            flexShrink:      0,
            transition:      'background 0.2s, box-shadow 0.2s',
            boxShadow:       '0 0 20px rgba(167,139,250,0.3)',
            whiteSpace:      'nowrap',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background  = '#b99cfc';
            (e.currentTarget as HTMLElement).style.boxShadow   = '0 0 32px rgba(167,139,250,0.55)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background  = '#a78bfa';
            (e.currentTarget as HTMLElement).style.boxShadow   = '0 0 20px rgba(167,139,250,0.3)';
          }}
        >
          Hire Me
        </Link>

        {/* ── Mobile burger ── */}
        <button
          className="mobile-burger"
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
          style={{
            display:         'none',
            width:           '40px',
            height:          '40px',
            alignItems:      'center',
            justifyContent:  'center',
            borderRadius:    '10px',
            border:          '1px solid rgba(255,255,255,0.1)',
            background:      'rgba(255,255,255,0.05)',
            color:           '#fff',
            cursor:          'pointer',
            flexShrink:      0,
          }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* ── Mobile dropdown ── */}
      {open && (
        <div
          style={{
            position:       'absolute',
            top:            '100%',
            left:           0,
            right:          0,
            background:     'rgba(2,0,16,0.98)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderBottom:   '1px solid rgba(255,255,255,0.08)',
            boxShadow:      '0 20px 40px rgba(0,0,0,0.6)',
            zIndex:         999,
          }}
        >
          <div
            style={{
              maxWidth: '1280px',
              margin:   '0 auto',
              padding:  '32px',
              display:  'flex',
              flexDirection: 'column',
              gap:      '20px',
            }}
          >
            {LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                style={{
                  color:          'rgba(255,255,255,0.75)',
                  fontSize:       '24px',
                  fontWeight:     700,
                  textDecoration: 'none',
                  transition:     'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
              >
                {label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              style={{
                marginTop:      '12px',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                height:         '56px',
                borderRadius:   '16px',
                background:     '#a78bfa',
                color:          '#020010',
                fontSize:       '18px',
                fontWeight:     900,
                textDecoration: 'none',
              }}
            >
              Hire Me
            </Link>
          </div>
        </div>
      )}

      {/* ── Responsive show/hide via injected style tag ── */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav  { display: flex !important; align-items: center; gap: 36px; flex: 1; justify-content: center; }
          .desktop-cta  { display: flex !important; }
          .mobile-burger { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav  { display: none !important; }
          .desktop-cta  { display: none !important; }
          .mobile-burger { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
