'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, Github, Linkedin, MessageCircle } from 'lucide-react';

const HeroBackground = dynamic(() => import('@/components/3d/HeroBackground'), {
  ssr: false,
  loading: () => <div style={{ position: 'absolute', inset: 0, background: '#020010' }} />,
});

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  show:   { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position:       'relative',
        minHeight:      '100vh',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        overflow:       'hidden',
        background:     '#020010',
        paddingTop:     '88px',
        paddingBottom:  '80px',
      }}
    >
      <HeroBackground />

      <div
        style={{
          position:   'absolute',
          bottom:      0,
          left:        0,
          right:       0,
          height:     '200px',
          background: 'linear-gradient(to top, #020010, transparent)',
          zIndex:      2,
          pointerEvents: 'none',
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          position:  'relative',
          zIndex:     10,
          maxWidth:  '1280px',
          width:     '100%',
          margin:    '0 auto',
          padding:   '0 32px',
          textAlign: 'center',
        }}
      >
        <motion.div
          variants={item}
          style={{
            display:        'inline-flex',
            alignItems:     'center',
            gap:             '8px',
            padding:         '8px 20px',
            borderRadius:   '100px',
            background:     'rgba(167,139,250,0.08)',
            border:         '1px solid rgba(167,139,250,0.25)',
            backdropFilter: 'blur(8px)',
            marginBottom:   '36px',
          }}
        >
          <span
            style={{
              width: '8px', height: '8px', borderRadius: '50%',
              background: '#a78bfa',
              boxShadow: '0 0 8px #a78bfa',
              animation: 'pulse 2s infinite',
              display: 'block',
              flexShrink: 0,
            }}
          />
          <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
            Available for new opportunities
          </span>
        </motion.div>

        <motion.h1 variants={item} style={{ lineHeight: 1.15, marginBottom: '32px', fontWeight: 900 }}>
          <span style={{ display: 'block', fontSize: 'clamp(3rem, 10vw, 8.5rem)', color: '#fff', letterSpacing: '-0.03em' }}>
            Designing
          </span>
          <span className="text-gradient" style={{ display: 'block', fontSize: 'clamp(3rem, 10vw, 8.5rem)', letterSpacing: '-0.03em' }}>
            intelligent
          </span>
          <span style={{ display: 'block', fontSize: 'clamp(3rem, 10vw, 8.5rem)', color: '#fff', letterSpacing: '-0.03em' }}>
            experiences
          </span>
        </motion.h1>

        <motion.p variants={item} style={{ color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', fontWeight: 300, lineHeight: 1.7, maxWidth: '680px', margin: '0 auto 48px' }}>
          Hello. I am <strong style={{ color: '#fff', fontWeight: 600 }}>Zuhaib</strong>. I specialize in building robust web applications and advanced AI automation systems that help businesses thrive in the modern digital landscape.
        </motion.p>

        <motion.div variants={item} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
          <Link
            href="#projects"
            style={{
              display:        'inline-flex',
              alignItems:     'center',
              gap:             '8px',
              padding:         '16px 36px',
              borderRadius:   '100px',
              background:     '#a78bfa',
              color:          '#020010',
              fontSize:       '14px',
              fontWeight:     900,
              textDecoration: 'none',
              letterSpacing:  '0.05em',
              textTransform:  'uppercase',
              boxShadow:      '0 0 30px rgba(167,139,250,0.35)',
              transition:     'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.transform = 'scale(1.05)';
              el.style.boxShadow = '0 0 50px rgba(167,139,250,0.55)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.transform = 'scale(1)';
              el.style.boxShadow = '0 0 30px rgba(167,139,250,0.35)';
            }}
          >
            Explore My Work <ArrowRight size={18} />
          </Link>

          <a
            href="https://wa.me/923063213951"
            target="_blank"
            rel="noreferrer"
            style={{
              display:        'inline-flex',
              alignItems:     'center',
              gap:             '8px',
              padding:         '16px 36px',
              borderRadius:   '100px',
              background:     'rgba(255,255,255,0.05)',
              border:         '1px solid rgba(255,255,255,0.12)',
              color:          '#fff',
              fontSize:       '14px',
              fontWeight:     900,
              textDecoration: 'none',
              letterSpacing:  '0.05em',
              textTransform:  'uppercase',
              backdropFilter: 'blur(8px)',
              transition:     'background 0.2s',
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)')}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)')}
          >
            WhatsApp Me <MessageCircle size={16} />
          </a>
        </motion.div>

        <motion.div variants={item} style={{ marginTop: '72px', display: 'flex', justifyContent: 'center', gap: '40px', opacity: 0.4 }}>
          <Link href="https://github.com/Dzuhaib" target="_blank" rel="noreferrer" style={{ color: '#fff', transition: 'color 0.2s, transform 0.2s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#a78bfa'; (e.currentTarget as HTMLElement).style.transform = 'scale(1.15)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#fff'; (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}>
            <Github size={26} />
          </Link>
          <Link href="https://linkedin.com/in/zuhaibah" target="_blank" rel="noreferrer" style={{ color: '#fff', transition: 'color 0.2s, transform 0.2s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#a78bfa'; (e.currentTarget as HTMLElement).style.transform = 'scale(1.15)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#fff'; (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}>
            <Linkedin size={26} />
          </Link>
        </motion.div>
      </motion.div>

      <div style={{ position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', opacity: 0.25, pointerEvents: 'none' }}>
        <span style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{ width: '2px', height: '20px', background: 'rgba(255,255,255,0.6)', borderRadius: '2px', animation: 'scrollBounce 2s infinite' }} />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @keyframes scrollBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}
