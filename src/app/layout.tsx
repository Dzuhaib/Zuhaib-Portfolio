import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

// ─── SEO Metadata (researched high-intent keywords) ───────────────────────────
export const metadata: Metadata = {
  // Primary keyword in title — kept under 60 chars
  title: 'Zuhaib | Full Stack Developer & AI Automation Engineer',

  // Meta description — under 160 chars, includes primary + secondary keywords
  description:
    'Zuhaib is a Full Stack Developer & AI Automation Engineer specializing in Next.js, React, AI chatbots, web automation, and high-performance digital products.',

  // Keywords — long-tail, high-intent terms for this niche
  keywords: [
    'Full Stack Developer',
    'AI Automation Engineer',
    'Next.js Developer',
    'React Developer',
    'AI Chatbot Development',
    'Web Automation Services',
    'Custom AI Chatbot',
    'GPT-4 Integration Developer',
    'n8n Automation Developer',
    'WordPress Developer',
    'Website Management Services',
    'Hire Full Stack Developer',
    'Freelance AI Developer',
    'Business Automation Solutions',
    'Next.js Portfolio',
    'TypeScript Developer',
    'Node.js Backend Developer',
    'Zuhaib Developer Portfolio',
  ],

  authors: [{ name: 'Zuhaib', url: 'https://github.com/Dzuhaib' }],
  creator: 'Zuhaib',
  publisher: 'Zuhaib',

  // Canonical URL — update with real domain when deployed
  metadataBase: new URL('https://zuhaib.dev'),
  alternates: { canonical: '/' },

  // Open Graph — for rich social sharing (LinkedIn, Twitter, WhatsApp, etc.)
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://zuhaib.dev',
    siteName: 'Zuhaib — Full Stack Developer & AI Automation Engineer',
    title: 'Zuhaib | Full Stack Developer & AI Automation Engineer',
    description:
      'Hire Zuhaib — expert in Next.js, React, AI chatbot development, business automation, WordPress, and full-stack engineering. Delivering premium digital products.',
    images: [
      {
        url: '/og-image.png', // add a 1200x630 OG image to /public
        width: 1200,
        height: 630,
        alt: 'Zuhaib — Full Stack Developer & AI Automation Engineer',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Zuhaib | Full Stack Developer & AI Automation Engineer',
    description:
      'Expert in Next.js, React, AI chatbots, n8n automation, WordPress & full-stack development. Available for new projects.',
    images: ['/og-image.png'],
    creator: '@zuhaib_dev',
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Verification placeholders (add keys after setting up Search Console / Bing)
  // verification: {
  //   google: 'YOUR_GOOGLE_VERIFICATION_CODE',
  //   yandex: 'YOUR_YANDEX_CODE',
  //   bing:   'YOUR_BING_CODE',
  // },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Structured Data — JSON-LD Person schema for rich Google results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Zuhaib',
              url: 'https://zuhaib.dev',
              sameAs: [
                'https://github.com/Dzuhaib',
                'https://linkedin.com/in/zuhaibah',
              ],
              jobTitle: 'Full Stack Developer & AI Automation Engineer',
              description:
                'Full Stack Developer specializing in Next.js, React, AI chatbot development, business automation, and WordPress.',
              knowsAbout: [
                'Full Stack Development',
                'AI Automation',
                'Next.js',
                'React',
                'Node.js',
                'AI Chatbot Development',
                'GPT-4 Integration',
                'n8n Automation',
                'WordPress Development',
                'Website Management',
                'TypeScript',
                'PostgreSQL',
              ],
              offers: {
                '@type': 'Offer',
                description: 'Freelance full stack development and AI automation services',
                availability: 'https://schema.org/InStock',
              },
            }),
          }}
        />

        {/* WebSite schema — enables Google Sitelinks search */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Zuhaib — Developer Portfolio',
              url: 'https://zuhaib.dev',
            }),
          }}
        />
      </head>
      <body className={`${jakarta.variable} antialiased`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
