import React from 'react';
export default function Card({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="card">
      <div className="mb-2 text-sm font-semibold text-gray-700">{title}</div>
      <div>{children}</div>
    </div>
  );
}
