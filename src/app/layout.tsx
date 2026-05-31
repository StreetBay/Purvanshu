import type { Metadata } from 'next';
import './globals.css';
import ThemeRegistry from '@/components/ThemeRegistry';
import Navbar from '@/components/Navbar';
import InstallPrompt from '@/components/InstallPrompt';

export const metadata: Metadata = {
  metadataBase: new URL('https://streetbay.github.io/Purvanshu'),
  manifest: '/Purvanshu/manifest.webmanifest',
  title: {
    default: 'Purvanshu Kamdar | Senior UI Architect & Frontend Lead | React · Angular',
    template: '%s | Purvanshu Kamdar – UI Architect'
  },
  description:
    'Purvanshu Kamdar – Senior UI Architect & Frontend Lead with 12+ years building enterprise-grade web apps for Citibank, Morgan Stanley & TCS. Expert in React, Angular, TypeScript, design systems, and AI-augmented development. Available for senior architect, lead developer, and principal engineer roles.',
  keywords: [
    // Name searches
    'Purvanshu Kamdar', 'Purvanshu', 'Kamdar UI developer',
    // Role-based SEO (all variants)
    'UI Architect', 'Frontend Architect', 'Senior UI Architect', 'Principal UI Architect',
    'UI Lead', 'Frontend Lead', 'Senior Frontend Lead', 'Senior UI Lead',
    'UI Developer', 'Frontend Developer', 'Senior Frontend Developer', 'Senior UI Developer',
    'UI Engineer', 'Frontend Engineer', 'Senior Frontend Engineer', 'Senior UI Engineer',
    'React Architect', 'Angular Architect', 'React Lead', 'Angular Lead',
    'Senior React Developer', 'Senior Angular Developer',
    'Frontend Principal Engineer', 'UI Principal Engineer',
    'Full Stack Architect', 'JavaScript Architect', 'TypeScript Architect',
    // Technology specific
    'React Expert', 'Angular Expert', 'TypeScript Expert', 'Next.js Developer',
    'Design System Architect', 'Micro-frontend Architect', 'Component Library Expert',
    // Domain expertise
    'BFSI UI Developer', 'Fintech Frontend Developer', 'Banking UI Architect',
    'Finance UI Lead', 'Capital Markets Frontend', 'Telecom UI Developer',
    // Leadership
    'Tech Lead Frontend', 'Engineering Manager Frontend', 'UI Team Lead',
    'Frontend Mentor', 'Agile UI Lead', 'Scrum Frontend Lead',
    // AI & modern tooling
    'GitHub Copilot Expert', 'AI-augmented Development', 'GenAI Developer',
    // Certifications & tools
    'Ag-Grid Expert', 'RxJS Expert', 'WebSocket Frontend', 'CI/CD Frontend',
    // Location + role (international reach)
    'India UI Architect', 'Remote Frontend Lead', 'Remote UI Architect',
    'Ahmedabad UI Developer', 'Mumbai UI Architect',
  ],
  authors: [{ name: 'Purvanshu Kamdar', url: 'https://linkedin.com/in/purvanshu' }],
  creator: 'Purvanshu Kamdar',
  publisher: 'Purvanshu Kamdar',
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://streetbay.github.io/Purvanshu',
    title: 'Purvanshu Kamdar | Senior UI Architect & Frontend Lead',
    description:
      '12+ years crafting enterprise UI at Citi, Morgan Stanley & TCS. React · Angular · TypeScript · Design Systems · AI-powered Development. Open to senior architect and lead roles.',
    siteName: 'Purvanshu Kamdar – UI Architect Portfolio',
    images: [
      {
        url: 'https://streetbay.github.io/Purvanshu/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Purvanshu Kamdar – Senior UI Architect & Frontend Lead',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Purvanshu Kamdar | Senior UI Architect & Frontend Lead',
    description: '12+ years crafting enterprise UI at Citi, Morgan Stanley & TCS. React · Angular · AI Dev. Open to senior architect roles.',
    creator: '@purvanshukamdar',
    images: ['https://streetbay.github.io/Purvanshu/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://streetbay.github.io/Purvanshu',
  },
  other: {
    'google-site-verification': 'YOUR_GSV_TOKEN',
    'theme-color': '#6750A4',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@300,400,500,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <meta name="format-detection" content="telephone=no" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Purvanshu Kamdar',
              url: 'https://streetbay.github.io/Purvanshu',
              jobTitle: ['Senior UI Architect', 'Frontend Lead', 'AVP UI at Citicorp'],
              description:
                'Senior UI Architect and Frontend Lead with 12+ years of enterprise experience in Banking, Telecom, and Government sectors. Expert in React, Angular, TypeScript, and AI-augmented development.',
              sameAs: ['https://linkedin.com/in/purvanshu'],
              knowsAbout: [
                'React', 'Angular', 'TypeScript', 'JavaScript', 'UI Architecture',
                'Design Systems', 'Micro-frontends', 'Agile Leadership', 'CI/CD',
                'Frontend Performance Optimization', 'Generative AI', 'WebSockets',
              ],
              alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: 'Nirma University',
                sameAs: 'https://www.nirmauni.ac.in',
              },
              worksFor: {
                '@type': 'Organization',
                name: 'Citicorp Services India Pvt Ltd',
              },
              hasOccupation: {
                '@type': 'Occupation',
                name: 'Senior UI Architect',
                occupationLocation: { '@type': 'Country', name: 'India' },
                skills: 'React, Angular, TypeScript, UI Architecture, Team Leadership',
              },
            }),
          }}
        />
      </head>
      <body>
        <ThemeRegistry>
          <Navbar />
          <InstallPrompt />
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
