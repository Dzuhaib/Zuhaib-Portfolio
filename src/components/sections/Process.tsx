'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discovery Phase',
    desc: 'We initiate by completely understanding your business objectives and technical requirements. This allows us to architect a solution perfectly mapped to your goals.'
  },
  {
    num: '02',
    title: 'System Architecture',
    desc: 'We construct an extensive technical blueprint detailing the software structure database schema and user experience flows before writing any code.'
  },
  {
    num: '03',
    title: 'Active Development',
    desc: 'Leveraging modern frameworks we build your application progressively maintaining constant communication to ensure absolute alignment with your expectations.'
  },
  {
    num: '04',
    title: 'Testing and Launch',
    desc: 'Rigorous performance evaluation and security auditing occur before deploying your product ensuring a flawless operational experience for your users.'
  }
];

export default function Process() {
  return (
    <section id="process" className="section" style={{ background: '#020010', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px' }}>
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '80px' }}>
          <span style={{ color: '#06b6d4', fontSize: '12px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Workflow</span>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, margin: '16px 0 20px', letterSpacing: '-0.03em' }}>
            A proven <span className="text-gradient">methodology</span> for success.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '17px', fontWeight: 400, maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
            Delivering complex software requires a disciplined approach. Our structured methodology guarantees quality predictability and exceptional outcomes.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass"
              style={{ borderRadius: '20px', padding: '40px 32px', position: 'relative', overflow: 'hidden' }}
            >
              <div style={{ position: 'absolute', top: '-10px', right: '-10px', fontSize: '120px', fontWeight: 900, color: 'rgba(255,255,255,0.02)', lineHeight: 1, pointerEvents: 'none' }}>
                {step.num}
              </div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: '#06b6d4', letterSpacing: '0.1em', marginBottom: '16px' }}>
                Phase {step.num}
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '16px' }}>{step.title}</h3>
              <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, fontWeight: 400 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
