'use client';

import { motion } from 'framer-motion';
import { Bot, Code2, Layout, Settings2, Layers, Zap, MonitorCheck, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    title: 'Artificial Intelligence Chatbots',
    icon: Bot,
    color: '#a78bfa',
    desc: 'Bespoke virtual assistants built on generative models that keep your users engaged and solve support requests instantly.',
    features: ['Generative model integration', 'Custom knowledge source configurations', 'Broad platform accessibility'],
    link: 'https://aivized.com',
  },
  {
    title: 'Modern Web Applications',
    icon: Code2,
    color: '#6366f1',
    desc: 'Exceptionally fast responsive applications constructed with a deep focus on search engine optimization and user experience.',
    features: ['Server rendered pages', 'Perfect performance metrics', 'Seamless micro interactions'],
    link: '/services#web',
  },
  {
    title: 'Content Management Solutions',
    icon: Layout,
    color: '#06b6d4',
    desc: 'Tailored platforms using specialized themes and extensions meant specifically for professional online storefronts and corporate websites.',
    features: ['Headless architecture', 'Custom theme engineering', 'Commerce integrations'],
    link: '/services#cms',
  },
  {
    title: 'Business Automation Workflows',
    icon: Settings2,
    color: '#fb923c',
    desc: 'Optimized operational pipelines connecting your customer relationship managers to external applications via powerful automation logic.',
    features: ['Make com logic building', 'Client acquisition pipelines', 'Data synchronization'],
    link: '/services#automation',
  },
  {
    title: 'Comprehensive Software Engineering',
    icon: Layers,
    color: '#f472b6',
    desc: 'Robust foundational logic and server interfaces crafted for systems expecting high traffic and significant complexity.',
    features: ['Relational database design', 'Serverless execution architecture', 'Optimal uptime solutions'],
    link: '/services#engineering',
  },
  {
    title: 'Digital Property Oversight',
    icon: MonitorCheck,
    color: '#34d399',
    desc: 'Continuous surveillance and routine improvements applied to your live platform ensuring security is always prioritized.',
    features: ['Routine health checks', 'Uptime surveillance', 'Application patching'],
    link: '/services#oversight',
  },
];

export default function Services() {
  return (
    <section id="services" className="section" style={{ background: '#020010', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '72px' }}>
          <span style={{ color: '#a78bfa', fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Services</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, margin: '16px 0 20px', letterSpacing: '-0.03em' }}>
            Elevate your <span className="text-gradient">organization</span> with intelligent solutions.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '17px', fontWeight: 400, maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
            Advanced technological architectures engineered specifically to simplify operational complexity and accelerate growth.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass"
              style={{ borderRadius: '20px', padding: '36px', display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
                <s.icon size={28} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, letterSpacing: '-0.01em' }}>{s.title}</h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, fontWeight: 400, flexGrow: 1 }}>{s.desc}</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '20px', marginBottom: '20px' }}>
                {s.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>
                    <Zap size={13} style={{ color: s.color, flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>
              
              <Link
                href={s.link}
                target={s.link.startsWith('http') ? '_blank' : '_self'}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  padding: '12px 20px', borderRadius: '100px',
                  background: 'rgba(255,255,255,0.05)', color: '#fff',
                  fontSize: '13px', fontWeight: 700, textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.1)',
                  transition: 'background 0.2s', alignSelf: 'flex-start'
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
              >
                Learn More
                <ExternalLink size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
        
        {/* WhatsApp CTA */}
        <div style={{ marginTop: '60px', textAlign: 'center' }}>
          <a
             href="https://wa.me/923063213951"
             target="_blank"
             rel="noreferrer"
             style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '16px 36px', borderRadius: '100px', background: '#a78bfa', color: '#020010', fontSize: '15px', fontWeight: 800, textDecoration: 'none', letterSpacing: '0.05em', textTransform: 'uppercase', boxShadow: '0 0 30px rgba(167,139,250,0.3)', transition: 'transform 0.2s, box-shadow 0.2s' }}
             onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 50px rgba(167,139,250,0.5)'; }}
             onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(167,139,250,0.3)'; }}
          >
             Discuss Your Requirements on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
