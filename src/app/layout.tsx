import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import LenisProvider from '@/components/LenisProvider';
import Spotlight from '@/components/Spotlight';
import Navbar from '@/components/Navbar';
import { ThemeProvider } from '@/components/ThemeProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Dev Aryan Khare | Full Stack & Agentic AI Developer | SIH 2025 Winner',
  description:
    'Official portfolio of Dev Aryan Khare, B.Tech CSE student at IIIT Bhopal, SIH 2025 Winner, and Full Stack & Generative AI engineer building scalable multi-agent platforms and digital products.',
  keywords: [
    'Dev Aryan Khare',
    'Full Stack Developer',
    'SIH 2025 Winner',
    'Smart India Hackathon',
    'IIIT Bhopal',
    'Agentic AI',
    'LangGraph',
    'Multi-Agent Systems',
    'Open Source Contributor',
    'React Developer',
    'Next.js Portfolio',
    'Software Engineer India',
  ],
  authors: [{ name: 'Dev Aryan Khare' }],
  creator: 'Dev Aryan Khare',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = (stored === 'light' || stored === 'dark') ? stored : 'light';
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased light`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full bg-[#F8FAFC] dark:bg-[#0A0A0A] text-zinc-900 dark:text-[#F5F5F7] flex flex-col font-sans select-text transition-colors duration-300">
        <ThemeProvider>
          <LenisProvider>
            <Spotlight />
            <Navbar />
            <div className="flex-1 flex flex-col">
              {children}
            </div>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
