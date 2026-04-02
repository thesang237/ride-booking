import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aura Mobility — Intercept Point Prototype',
  description:
    'Interactive prototype for Aura Mobility, a P2P commute ride-hailing app for HCMC. Demonstrates the Intercept Point experience — match, walk, meet.',
  keywords: ['ride-hailing', 'HCMC', 'commute', 'intercept point', 'UX prototype'],
  openGraph: {
    title: 'Aura Mobility — Intercept Point Prototype',
    description: 'P2P commute ride-hailing for HCMC. Walk to a pickup point, save 40%, ride smarter.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#0D9E6F" />
        <link rel="preconnect" href="https://api.mapbox.com" />
      </head>
      <body className="min-h-full bg-[#0D9E6F]" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
