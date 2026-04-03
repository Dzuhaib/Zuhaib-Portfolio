'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: 'Zuhaib transformed our internal operations completely. His automation structures saved us countless hours of manual work and entirely eliminated tedious processes.',
    author: 'Sarah Jenkins',
    role: 'Operations Director',
    company: 'TechFlow Solutions'
  },
  {
    quote: 'The artificial intelligence assistant he built for our customer portal dramatically reduced support tickets. His comprehension of complex systems is absolutely exceptional.',
    author: 'Michael Chang',
    role: 'Chief Technology Officer',
    company: 'Global Retailers'
  },
  {
    quote: 'We needed a highly performant web application rebuilt from scratch. He delivered a stunning blazing fast product that significantly boosted our conversion rates.',
    author: 'Elena Rodriguez',
    role: 'Marketing Head',
    company: 'Elevate Digital'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section" style={{ background: '#020010', position: 'relative' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '80px' }}>
          <span style={{ color: '#fb923c', fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Client Feedback</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, margin: '16px 0 20px', letterSpacing: '-0.03em' }}>
            Trusted by <span className="text-gradient">forward thinking</span> companies.
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass"
              style={{ borderRadius: '20px', padding: '40px', display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ fontSize: '60px', color: 'rgba(251,146,60,0.15)', lineHeight: 0.5, marginBottom: '20px', fontFamily: 'serif' }}>
                &ldquo;
              </div>
              <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontStyle: 'italic', flexGrow: 1, marginBottom: '32px' }}>
                {t.quote}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #fb923c, #f97316)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 800, color: '#fff' }}>
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#fff' }}>{t.author}</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>
                    {t.role} at {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
