import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Projects from '@/components/sections/Projects';
import TechStack from '@/components/sections/TechStack';
import Process from '@/components/sections/Process';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

// Page-level metadata (overrides layout defaults for this specific page)
export const metadata: Metadata = {
  title: 'Zuhaib | Full Stack Developer & AI Automation Engineer — Portfolio',
  description:
    'Explore Zuhaib\'s portfolio — a Full Stack Developer & AI Automation Engineer delivering Next.js web apps, AI chatbots, business automation, and WordPress solutions.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <TechStack />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
