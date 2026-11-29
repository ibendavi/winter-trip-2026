import type { Metadata } from 'next';
import './globals.css';

const basePath = process.env.BASE_PATH ?? '/winter-trip-2026';

const description =
  'Version 2 of a 13-day family winter road trip in the Arizona low desert, Dec 21, 2026 to Jan 2, 2027: the Superstitions and the Salt River, Tonto, Organ Pipe at Christmas, Tucson, Tombstone, Bisbee, Kartchner Caverns, and luminarias in Phoenix, with things to do, places to eat, events, stays, a detailed map, weather, and the NOAA El Niño outlook.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ibendavi.github.io'),
  title: 'The Warm Desert Loop, version 2 | Winter Break 2026',
  description,
  // A family plan with travel dates: keep it out of search results. Anyone with the link can still open it.
  robots: { index: false, follow: false },
  openGraph: {
    title: 'The Warm Desert Loop, version 2 | Winter Break 2026',
    description,
    url: `https://ibendavi.github.io${basePath}/`,
    siteName: 'The Warm Desert Loop',
    images: [
      {
        url: `${basePath}/og.png`,
        width: 1200,
        height: 630,
        alt: 'The Superstition Mountains with the title The warm desert loop',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Warm Desert Loop, version 2 | Winter Break 2026',
    description,
    images: [`${basePath}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
