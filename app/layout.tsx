import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'LAWAND STORE',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ckb">
      <body>{children}</body>
    </html>
  );
}
