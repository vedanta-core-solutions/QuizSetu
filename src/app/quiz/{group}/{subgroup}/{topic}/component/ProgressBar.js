'use client';
import React from 'react';

export default function ProgressBar({ current, total }) {
  const progress = (current / total) * 100;

  return (
    <div className="w-full bg-gray-300 rounded-full h-4 overflow-hidden mb-4">
      <div
        className="h-4 bg-green-500 transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
