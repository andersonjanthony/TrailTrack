'use client';
import React, { useState } from 'react';

export default function InfoPopover({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-block">
      <button className="ml-2 text-gray-500 underline" onClick={() => setOpen(!open)}>what's this?</button>
      {open && (
        <div className="absolute z-10 mt-2 w-64 p-3 bg-white border rounded-xl shadow">
          <div className="text-sm text-gray-700">{text}</div>
        </div>
      )}
    </span>
  );
}
