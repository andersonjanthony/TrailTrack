import React from 'react';
import Card from '../../components/Card';

export default async function TrailmixPage() {
  // Placeholder timeline items
  const items = [
    { id: '1', title: 'Admin Beginner: Data Modeling', completedAt: '2025-08-06T13:00:00Z' },
    { id: '2', title: 'Admin Beginner: Formulas & Validations', completedAt: '2025-08-07T09:30:00Z' },
  ];
  return (
    <main className="space-y-4">
      <Card title="Timeline">
        <ul className="space-y-2">
          {items.map(i => (
            <li key={i.id} className="border-b pb-2">
              <div className="font-medium">{i.title}</div>
              <div className="text-xs text-gray-600">Completed {new Date(i.completedAt).toLocaleString()}</div>
              <details className="mt-1">
                <summary className="text-sm text-gray-700 cursor-pointer">Real‑World Context + 1‑Minute Check</summary>
                <div className="text-sm mt-2">Example: How would you model Cases vs Assets?</div>
              </details>
            </li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
