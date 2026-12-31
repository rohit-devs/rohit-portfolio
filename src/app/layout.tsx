import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import '@/styles/globals.scss';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Rohit Mohotkar | Full-Stack Developer · AI Enthusiast',
  description:
    'Portfolio of Rohit Mohotkar — Full-Stack Developer, AI Enthusiast, and IT Undergraduate. Building impactful web apps, AI tools, and Android applications.',
  keywords: [
    'Rohit Mohotkar',
    'Full-Stack Developer',
    'AI Enthusiast',
    'React',
    'Next.js',
    'FastAPI',
    'Spring Boot',
    'Portfolio',
  ],
  authors: [{ name: 'Rohit Mohotkar' }],
  openGraph: {
    title: 'Rohit Mohotkar | Full-Stack Developer · AI Enthusiast',
    description:
      'Building full-stack applications, AI-powered tools, and impactful products.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable}`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
