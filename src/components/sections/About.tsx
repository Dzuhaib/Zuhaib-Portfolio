'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const stats = [
  { value: '5+',  label: 'Years of Experience' },
  { value: '50+', label: 'Projects Delivered'  },
  { value: '40+', label: 'Satisfied Clients'   },
  { value: '25+', label: 'AI Solutions Built'  },
];

const highlights = [
  'Full Stack Web Development React Node js Next js',
  'Artificial Intelligence Chatbot Integration',
  'Business Process Automation Make com CRM',
  'Database Architecture PostgreSQL MongoDB',
  'WordPress CMS Development',
  'Search Engine Optimization',
];

export default function About() {
  return (
    <section id="about" className="section" style={{ background: '#020010', position: 'relative', overflow: 'hidden' }}>

      <div style={{ position: 'absolute', top: '0', right: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(167,139,250,0.05) 0%, transparent 65%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1 }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '72px' }}
        >
          <span style={{ color: '#a78bfa', fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>About Me</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, margin: '16px 0 20px', letterSpacing: '-0.03em' }}>
            The developer crafting <span className="text-gradient">innovative</span> solutions.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '17px', fontWeight: 400, maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
            I transform ambitious concepts into incredibly fast and intelligent software products that accelerate business success.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: '64px', alignItems: 'center' }}>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}
          >
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.65)', fontWeight: 400, lineHeight: 1.8 }}>
              My name is <strong style={{ color: '#fff', fontWeight: 700 }}>Zuhaib</strong>. I am a software developer and automation architect with over five years of experience. I create applications that blend exceptional design with reliable engineering principles.
            </p>
            <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.5)', fontWeight: 400, lineHeight: 1.8 }}>
              Whether I am constructing intelligent virtual assistants or complex business workflows, I focus entirely on delivering outcomes that exceed client expectations and foster long term growth.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {highlights.map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <CheckCircle2 size={18} style={{ color: '#a78bfa', flexShrink: 0 }} />
                  <span style={{ fontSize: '15px', fontWeight: 500, color: 'rgba(255,255,255,0.75)' }}>{item}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/923063213951"
              target="_blank"
              rel="noreferrer"
              style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '13px 28px', borderRadius: '100px', background: '#a78bfa', color: '#020010', fontSize: '14px', fontWeight: 700, textDecoration: 'none', boxShadow: '0 0 24px rgba(167,139,250,0.3)', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(167,139,250,0.45)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px rgba(167,139,250,0.3)'; }}
            >
              Contact Me on WhatsApp
              <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {stats.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.07 }}
                  className="glass"
                  style={{ borderRadius: '20px', padding: '32px 24px' }}
                >
                  <div style={{ fontSize: '3rem', fontWeight: 800, color: '#a78bfa', lineHeight: 1, letterSpacing: '-0.04em' }}>{value}</div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.45)', marginTop: '8px', lineHeight: 1.4 }}>{label}</div>
                </motion.div>
              ))}
            </div>

            <div className="glass" style={{ borderRadius: '20px', padding: '32px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, right: 0, width: '180px', height: '180px', background: 'radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
              <p style={{ fontSize: '15px', fontStyle: 'italic', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, fontWeight: 400 }}>
                &ldquo;I believe in engineering excellence. I build systems that grow perfectly alongside your vision and remain reliable over time.&rdquo;
              </p>
              <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #a78bfa, #6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 800, color: '#fff', flexShrink: 0 }}>Z</div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700 }}>Zuhaib</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em' }}>Software Engineer</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
