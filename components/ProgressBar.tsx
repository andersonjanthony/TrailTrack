'use client';
import React from 'react';

export default function ProgressBar({ value = 0 }: { value?: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full bg-gray-200 rounded-full h-3">
      <div className="bg-gray-800 h-3 rounded-full transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}
