import type { Metadata } from 'next'
import { MotionConfig } from 'framer-motion'
import { ScrollProgress } from '@/components/ui/ScrollProgress'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'MD Shaz Ahmed | Full Stack Developer (.NET / React.js)',
  description:
    'Full Stack Developer with 5.5 years of experience building healthcare and enterprise platforms. Skilled in C#, ASP.NET Core, SQL Server, React.js, Kafka, and microservices architecture.',
  keywords: [
    'MD Shaz Ahmed',
    '.NET Developer',
    'Software Engineer',
    'ASP.NET Core',
    'C# Developer',
    'React.js',
    'Backend Developer',
    'Bangalore',
    'Kafka',
    'Microservices',
    'Healthcare Applications',
  ],
  authors: [{ name: 'MD Shaz Ahmed', url: 'https://github.com/shaz290' }],
  creator: 'MD Shaz Ahmed',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'MD Shaz Ahmed | Full Stack Developer (.NET / React.js)',
    description:
      'Full Stack Developer with 5.5 years of experience building healthcare and enterprise platforms.',
    siteName: 'MD Shaz Ahmed Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MD Shaz Ahmed | Full Stack Developer (.NET / React.js)',
    description:
      'Full Stack Developer with 5.5 years of experience building healthcare and enterprise platforms.',
  },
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-dark-base text-slate-200 font-body antialiased relative overflow-x-hidden">
        <MotionConfig reducedMotion="user">
          <ScrollProgress />
          <div className="relative z-10">
            {children}
          </div>
        </MotionConfig>
      </body>
    </html>
  )
}
