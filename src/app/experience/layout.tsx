import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Experience | 12+ Years UI Architecture & Leadership',
  description:
    'Professional timeline of Purvanshu Kamdar — AVP UI at Citicorp (Citi TTS), UI Lead at Morgan Stanley via TCS, UI SME at Sterlite Technologies. 12+ years of enterprise frontend leadership in BFSI, Telecom, and Government.',
  keywords: [
    'UI Architect Experience', 'Frontend Lead Experience', 'Citicorp UI Developer',
    'Morgan Stanley Frontend', 'Sterlite Technologies UI', 'BFSI Frontend Experience',
    'React Angular Experience 12 years', 'Enterprise UI Professional',
    'Purvanshu Kamdar Experience', 'Senior UI Developer Resume',
  ],
  openGraph: {
    title: 'Experience | Purvanshu Kamdar – UI Architect',
    description: '12+ years of enterprise UI architecture at Citi, TCS/Morgan Stanley, and STL. AVP UI, UI Lead, and UI SME roles across BFSI, Telecom, and Government.',
  },
};

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
