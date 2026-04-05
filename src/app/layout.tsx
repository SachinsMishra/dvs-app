import type { Metadata } from 'next';
import React from 'react';
import ThemeRegistry from '@/components/ThemeRegistry';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Virginia Veterans Network — Benefits, Services & Support | DVS Virginia',
  description: 'Your gateway to benefits, services, and support across the Commonwealth of Virginia.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <title>Virginia Veterans Network — Benefits, Services &amp; Support | DVS Virginia</title>
        <meta name="description" content="Virginia Department of Veterans Services — connecting Virginia's 678,000+ veterans to benefits, claims, employment, and support services." />
        <meta property="og:title" content="Virginia Veterans Network — DVS Virginia" />
        <meta property="og:description" content="Find benefits, file claims, get employment support, and connect with DVS counselors. Serving 678,000+ Virginia veterans." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="../../../assets/logo/dvs-logo-full-color.png" />
        <link rel="icon" href="../../../../favicon.ico" type="image/x-icon" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://dvs-virginia-ux-prototype.vercel.app/src/css/tokens.css" />
        <link rel="stylesheet" href="https://dvs-virginia-ux-prototype.vercel.app/src/css/base.css" />
        <link rel="stylesheet" href="https://dvs-virginia-ux-prototype.vercel.app/src/css/components.css" />
        <link rel="stylesheet" href="https://dvs-virginia-ux-prototype.vercel.app/src/css/components-sprint2.css" />
        <link rel="stylesheet" href="https://dvs-virginia-ux-prototype.vercel.app/src/css/utilities.css" />
        <link rel="stylesheet" href="https://dvs-virginia-ux-prototype.vercel.app/src/pages/01-homepage/variant-c/page.css"></link> 
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
