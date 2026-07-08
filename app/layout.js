import { Inter } from 'next/font/google';
import './globals.css';
import { MuiProvider } from '@/context/MuiProvider';
import Header from '@/components/common/Header/Header';
import Footer from '@/components/common/Footer/Footer';
import ScrollToTop from '@/components/common/ScrollToTop/ScrollToTop';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://www.medicareclinic.com'),
  title: {
    default: 'MediCare Clinic — Your Health, Our Priority',
    template: '%s | MediCare Clinic',
  },
  description:
    'MediCare Clinic offers world-class medical care across cardiology, neurology, orthopedics, pediatrics, dermatology, and more. Book your appointment today.',
  keywords: ['medical clinic', 'healthcare', 'doctors', 'cardiology', 'neurology', 'orthopedics', 'pediatrics'],
  authors: [{ name: 'MediCare Clinic' }],
  creator: 'MediCare Clinic',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.medicareclinic.com',
    siteName: 'MediCare Clinic',
    title: 'MediCare Clinic — Your Health, Our Priority',
    description: 'World-class healthcare services for you and your family.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'MediCare Clinic' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MediCare Clinic — Your Health, Our Priority',
    description: 'World-class healthcare services for you and your family.',
    images: ['/og-image.jpg'],
    creator: '@medicareclinic',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0077b6" />
      </head>
      <body className={inter.className}>
        <MuiProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </MuiProvider>
      </body>
    </html>
  );
}
