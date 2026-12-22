import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Krushna Bhutare | Data Science & Machine Learning',
  description: 'Portfolio of Krushna Sanjay Bhutare — Computer Engineering student, aspiring Data Scientist and Machine Learning Developer based in Pune, India.',
  openGraph: { title: 'Krushna Bhutare | Portfolio', description: 'Data Science, Machine Learning and Python Development', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
