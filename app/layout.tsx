import './globals.css';
import React from 'react';

export const metadata = { title: 'TrailMix Companion', description: 'Salesforce Admin Trailmix Companion' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="max-w-5xl mx-auto p-4 space-y-4">
          <header className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">TrailMix Companion</h1>
            <nav className="space-x-2">
              <a className="btn" href="/">Dashboard</a>
              <a className="btn" href="/trailmix">Trailmix</a>
              <a className="btn" href="/career">Career</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
