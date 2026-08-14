// app/layout.tsx
import React from 'react';
import { Analytics } from "@vercel/analytics/react"
import { Manrope } from 'next/font/google';
import './globals.css';


const manrope = Manrope({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={manrope.className}>
          {children}
          <Analytics />
      </body>
    </html>
  );
}
