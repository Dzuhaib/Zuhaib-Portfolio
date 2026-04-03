import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Bot, Code2, Layout, Settings2, Layers, MonitorCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services | Zuhaib — Full Stack Developer & AI Automation Engineer',
  description: 'Explore discrete software engineering services provided by Zuhaib, from full stack development to artificial intelligence logic.',
};

const fullServices = [
  {
    id: 'web',
    title: 'Modern Web Applications',
    icon: Code2,
    color: '#6366f1',
    desc: 'Exceptionally fast responsive applications constructed with a deep focus on search engine optimization and user experience. Leveraging modern frameworks like Next js and React entirely to ensure perfect layout stability.',
    features: ['Server rendered pages', 'Perfect performance metrics', 'Seamless interactive components', 'Custom code structure']
  },
  {
    id: 'chatbot',
    title: 'Artificial Intelligence Chatbots',
    icon: Bot,
    color: '#a78bfa',
    desc: 'Bespoke virtual assistants built on generative models that keep your users engaged and solve support requests instantly. Capable of digesting extensive company documentation perfectly.',
    features: ['Generative model integration', 'Custom knowledge configuration', 'Multi platform accessibility', 'Semantic understanding logic']
  },
  {
    id: 'cms',
    title: 'Content Management Solutions',
    icon: Layout,
    color: '#06b6d4',
    desc: 'Tailored platforms using specialized themes meant specifically for professional online storefronts and corporate websites. Emphasizing custom WordPress plugins without convoluted code overhead.',
    features: ['Headless architecture', 'Custom theme engineering', 'Commerce integrations', 'Search structure planning']
  },
  {
    id: 'automation',
    title: 'Business Automation Workflows',
    icon: Settings2,
    color: '#fb923c',
    desc: 'Optimized operational pipelines connecting your customer relationship managers to external applications via powerful automation logic using tools like Make com and native application programming interfaces.',
    features: ['Logic building through Make com', 'Client acquisition pipelines', 'Data synchronization protocols', 'Error handling logic']
  },
  {
    id: 'engineering',
    title: 'Comprehensive Software Engineering',
    icon: Layers,
    color: '#f472b6',
    desc: 'Robust foundational logic and server interfaces crafted for systems expecting high traffic and significant complexity. Perfect scaling architecture utilizing optimal cloud infrastructures.',
    features: ['Relational database design', 'Serverless execution architecture', 'Optimal uptime solutions', 'Secure token logic']
  },
  {
    id: 'oversight',
    title: 'Digital Property Oversight',
    icon: MonitorCheck,
    color: '#34d399',
    desc: 'Continuous surveillance and routine improvements applied to your live platform ensuring security is always prioritized and downtime is aggressively mitigated before it occurs.',
    features: ['Routine health checks', 'Uptime surveillance', 'Application patching', 'Daily server backups']
  }
];

export default function ServicesPage() {
  return (
    <main style={{ background: '#020010', minHeight: '100vh', paddingTop: '120px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 32px 80px' }}>
        <Link
          href="/#services"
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
        
        <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 900, lineHeight: 1, letterSpacing: '-0.03em', marginBottom: '24px' }}>
          Specialized <span className="text-gradient">Services</span>
        </h1>
        <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.5)', maxWidth: '600px', lineHeight: 1.7, marginBottom: '80px' }}>
          Deep expertise applied across multiple disciplines ensuring robust scalable outcomes for ambitious digital ventures.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {fullServices.map(s => (
            <div key={s.id} id={s.id} className="glass" style={{ borderRadius: '24px', padding: '48px', display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0 }}>
                <s.icon size={40} />
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '16px' }}>{s.title}</h3>
                <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '24px' }}>{s.desc}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                  {s.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '14px', fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: s.color }} />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: '80px', textAlign: 'center' }}>
          <a
             href="https://wa.me/923063213951"
             target="_blank"
             rel="noreferrer"
             className="whatsapp-btn"
             style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '16px 36px', borderRadius: '100px', background: '#a78bfa', color: '#020010', fontSize: '15px', fontWeight: 800, textDecoration: 'none', letterSpacing: '0.05em', textTransform: 'uppercase', boxShadow: '0 0 30px rgba(167,139,250,0.3)', transition: 'transform 0.2s, box-shadow 0.2s' }}
          >
             Discuss Requirements via WhatsApp
          </a>
        </div>
      </div>
      <style>{`
        .back-link:hover { color: #fff !important; }
        .whatsapp-btn:hover { transform: scale(1.05); box-shadow: 0 0 50px rgba(167,139,250,0.5) !important; }
      `}</style>
    </main>
  );
}
