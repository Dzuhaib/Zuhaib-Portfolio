'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Smartphone, Send, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

// Custom X icon for twitter replacement
const XIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>
  </svg>
);

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="section" style={{ background: '#020010', position: 'relative' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '80px', alignItems: 'center' }}>

          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span style={{ color: '#06b6d4', fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Contact</span>
            <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, lineHeight: 1.05, margin: '16px 0 24px', letterSpacing: '-0.04em' }}>
              Let us build something <span className="text-gradient">remarkable.</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '18px', fontWeight: 400, lineHeight: 1.7, marginBottom: '48px' }}>
              I am currently accepting new freelance projects and full time opportunities. Send me a message regarding your concept and I will respond promptly.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                { icon: Mail,     label: 'Email',   value: 'Info@csss.org', href: 'mailto:Info@csss.org' },
                { icon: Smartphone,label: 'WhatsApp',value: '+923063213951', href: 'https://wa.me/923063213951' },
                { icon: Github,   label: 'GitHub',  value: 'github.com/Dzuhaib',     href: 'https://github.com/Dzuhaib' },
                { icon: Linkedin, label: 'LinkedIn',value: 'linkedin.com/in/zuhaibah',href: 'https://linkedin.com/in/zuhaibah' },
                { icon: XIcon,    label: 'X Network',value: 'x.com/zuhaib_dev', href: 'https://x.com/zuhaib_dev' },
              ].map(({ icon: Icon, label, value, href }) => (
                <Link key={label} href={href} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none', color: '#fff' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(167,139,250,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a78bfa', flexShrink: 0 }}>
                    <Icon {...(label !== 'X Network' ? { size: 22 } : {})} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
                    <div style={{ fontSize: '16px', fontWeight: 600, color: '#fff', marginTop: '4px' }}>{value}</div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <form onSubmit={handleSubmit} className="glass" style={{ borderRadius: '24px', padding: '48px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Your Name</label>
                <input required type="text" placeholder="John Doe" 
                  style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px', color: '#fff', fontSize: '15px', outline: 'none', transition: 'border 0.2s' }} 
                  onFocus={e => e.target.style.borderColor = '#a78bfa'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Email Address</label>
                <input required type="email" placeholder="john@company.com" 
                  style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px', color: '#fff', fontSize: '15px', outline: 'none', transition: 'border 0.2s' }} 
                  onFocus={e => e.target.style.borderColor = '#a78bfa'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Project Details</label>
                <textarea required placeholder="Discuss your requirements entirely..." rows={5} 
                  style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px', color: '#fff', fontSize: '15px', outline: 'none', resize: 'vertical', transition: 'border 0.2s' }} 
                  onFocus={e => e.target.style.borderColor = '#a78bfa'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'} 
                />
              </div>

              <button
                type="submit"
                disabled={loading || success}
                style={{
                  height: '56px', width: '100%', borderRadius: '12px',
                  background: success ? '#34d399' : '#a78bfa', color: '#020010',
                  fontSize: '15px', fontWeight: 800, border: 'none', cursor: (loading || success) ? 'default' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  marginTop: '16px', transition: 'background 0.2s, transform 0.2s', textTransform: 'uppercase', letterSpacing: '0.05em',
                  boxShadow: success ? '0 0 24px rgba(52,211,153,0.3)' : '0 0 24px rgba(167,139,250,0.3)'
                }}
                onMouseEnter={e => { if (!loading && !success) (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { if (!loading && !success) (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)' }}
              >
                {loading ? (
                  <div style={{ width: '20px', height: '20px', border: '2px solid #020010', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                ) : success ? (
                  <><CheckCircle2 size={20} /> Message Sent</>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}
