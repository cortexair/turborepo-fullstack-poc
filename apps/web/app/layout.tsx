import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Turborepo Fullstack POC',
  description: 'TypeScript fullstack app with shared types',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
        <header style={{ marginBottom: '2rem' }}>
          <h1>🚀 Turborepo Fullstack POC</h1>
          <p>Next.js + Fastify + Shared Types</p>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
