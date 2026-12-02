import type { Metadata } from 'next';
import './globals.css';

const basePath = process.env.BASE_PATH ?? '/winter-trip-2026';

const description =
  'A family winter road trip in Arizona, Dec 22, 2026 to Jan 2, 2027: Christmas in Sedona (or near Phoenix if the weather turns), Organ Pipe Cactus National Monument, Tucson, Kartchner Caverns, Tombstone, and New Year in Bisbee. The day-by-day itinerary with timetables, what is booked, a Plan B, things to do, places to eat, a detailed map, and the weather.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ibendavi.github.io'),
  title: 'Sedona to Bisbee | Winter Break 2026',
  description,
  // A family plan with travel dates: keep it out of search results. Anyone with the link can still open it.
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Sedona to Bisbee | Winter Break 2026',
    description,
    url: `https://ibendavi.github.io${basePath}/`,
    siteName: 'Sedona to Bisbee',
    images: [
      {
        url: `${basePath}/og.png`,
        width: 1200,
        height: 630,
        alt: 'Cathedral Rock above Oak Creek with the title Sedona to Bisbee',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sedona to Bisbee | Winter Break 2026',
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
