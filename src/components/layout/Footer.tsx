'use client';

import Link from 'next/link';

// Custom X icon for footer
const XIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
  </svg>
);

import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: '#020010', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '60px 0 40px', position: 'relative' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px', marginBottom: '60px' }}>
          
          <div>
            <Link href="/" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #a78bfa, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '16px', color: '#fff' }}>
                Z
              </div>
              <span style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.02em' }}>Zuhaib.</span>
            </Link>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', lineHeight: 1.7, maxWidth: '280px' }}>
              Building exceptional digital properties and logic systems that accelerate corporate growth entirely.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '24px' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Home', 'About', 'Services', 'Projects', 'Process'].map(item => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#a78bfa')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '24px' }}>Social Matrix</h4>
            <div style={{ display: 'flex', gap: '16px' }}>
              {[
                { icon: Github, href: 'https://github.com/Dzuhaib' },
                { icon: Linkedin, href: 'https://linkedin.com/in/zuhaibah' },
                { icon: XIcon, href: 'https://x.com/zuhaib_dev' },
                { icon: Mail, href: 'mailto:Info@csss.org' }
              ].map(({ icon: Icon, href }, i) => (
                <Link key={i} href={href} target="_blank" rel="noreferrer"
                  style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', transition: 'background 0.2s, transform 0.2s' }}
                  onMouseEnter={e => { (e.currentTarget.style.background = '#a78bfa'); (e.currentTarget.style.transform = 'translateY(-3px)'); }}
                  onMouseLeave={e => { (e.currentTarget.style.background = 'rgba(255,255,255,0.05)'); (e.currentTarget.style.transform = 'translateY(0)'); }}
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '32px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px', alignItems: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}>
            &copy; {currentYear} Zuhaib. All rights reserved entirely.
          </p>
          <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', display: 'flex', gap: '24px' }}>
            <span style={{ cursor: 'pointer' }} onMouseEnter={e => (e.currentTarget.style.color = '#fff')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }} onMouseEnter={e => (e.currentTarget.style.color = '#fff')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}>Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
