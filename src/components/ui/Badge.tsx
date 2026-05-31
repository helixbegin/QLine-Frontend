import React from 'react';

export default function Badge({ children, color }: { children: React.ReactNode, color: string }) {
  const colorClasses: Record<string, string> = {
    blue: "bg-blue-100 text-blue-800 border-blue-200",
    green: "bg-green-100 text-green-800 border-green-200",
    yellow: "bg-yellow-100 text-yellow-800 border-yellow-200",
    red: "bg-red-100 text-red-800 border-red-200",
    gray: "bg-gray-100 text-gray-800 border-gray-200",
    indigo: "bg-indigo-100 text-indigo-800 border-indigo-200",
    orange: "bg-orange-100 text-orange-800 border-orange-200",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClasses[color] || colorClasses.gray}`}>
      {children}
    </span>
  );
}