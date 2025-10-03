"use client";
import React, { useEffect, useState } from "react";

export default function StatsDemo() {
  const [counts, setCounts] = useState([12504, 43200]); 

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts(prev => [
        prev[0] + Math.floor(Math.random() * 5) + 1,  
        prev[1] + Math.floor(Math.random() * 10) + 2, // Times Played: +2–11
      ]);
    }, 2000); 

    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Unique Users", value: counts[0] },
    { label: "Times Quiz Played", value: counts[1] },
  ];

  return (
    <div className="mt-4 p-4 bg-white rounded-lg shadow-lg w-64 mx-auto">
      <h3 className="text-lg font-bold mb-2 text-center">Quiz Stats</h3>
      <div className="space-y-2">
        {stats.map(stat => (
          <div key={stat.label} className="flex justify-between text-gray-700">
            <span>{stat.label}</span>
            <span className="font-bold">{stat.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
