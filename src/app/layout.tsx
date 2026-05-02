import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Purvanshu Kamdar | UI Architect & Frontend Specialist',
    template: '%s | Purvanshu Kamdar'
  },
  description: 'Expert UI/Frontend Architect with 12+ years experience delivering scalable web applications, driving UI transformations, and leading high-performing teams for global enterprises.',
  keywords: ['UI Architect', 'Frontend Specialist', 'React Expert', 'Angular Developer', 'Frontend Lead', 'Purvanshu Kamdar', 'Web Development', 'UI Transformation'],
  authors: [{ name: 'Purvanshu Kamdar', url: 'https://linkedin.com/in/purvanshu' }],
  creator: 'Purvanshu Kamdar',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://purvanshukamdar.dev', // Replace with your actual domain
    title: 'Purvanshu Kamdar | UI Architect & Frontend Specialist',
    description: 'Transforming complex business requirements into intuitive, high-performance web applications. 12+ years experience in Finance, Telecom, and Government domains.',
    siteName: 'Purvanshu Kamdar Portfolio',
    images: [
      {
        url: 'https://purvanshukamdar.dev/og-image.jpg', // Placeholder for actual image
        width: 1200,
        height: 630,
        alt: 'Purvanshu Kamdar - UI/Frontend Specialist',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Purvanshu Kamdar | UI Architect & Frontend Specialist',
    description: 'Expert UI/Frontend Architect with 12+ years experience delivering scalable web applications.',
    creator: '@purvanshu', // Replace if you have a handle
    images: ['https://purvanshukamdar.dev/og-image.jpg'],
  },
};

import ThemeRegistry from '@/components/ThemeRegistry';
import Navbar from '@/components/Navbar';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <Navbar />
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}
