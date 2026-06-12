import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'COSRX | Prescriptive Korean Skincare & Barrier Repair',
  description: 'Science-backed clinical formulas backing healthy skin through minimalism, ingredient transparency, and biological research. Engineered with pure active complexes.',
  keywords: 'skincare, K-beauty, Korean skincare, snail mucin, niacinamide, ceramides, centella, sensitive skin, acne solutions, barrier repair, clinical skincare',
  authors: [{ name: 'COSRX Labs' }],
  openGraph: {
    title: 'COSRX | Prescriptive Korean Skincare',
    description: 'Fortify your cellular elasticity and achieve lasting epidermal repair with COSRX science-backed formulas.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col font-sans bg-cream text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
