'use client'

import React from 'react'

export function ReadinessDial({ score }: { score: number }) {
  // A simple SVG circular progress ring
  const radius = 60
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (score / 100) * circumference

  // Color logic
  let color = 'text-red-500'
  if (score > 40) color = 'text-yellow-500'
  if (score > 75) color = 'text-emerald-500'

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative flex items-center justify-center">
        {/* Background Circle */}
        <svg className="transform -rotate-90 w-40 h-40">
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            className="text-zinc-200"
          />
          {/* Progress Circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="currentColor"
            strokeWidth="12"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`transition-all duration-1000 ease-out ${color}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute text-center">
          <span className="text-3xl font-bold">{score}%</span>
          <span className="block text-xs text-zinc-500 uppercase tracking-wider mt-1">Readiness</span>
        </div>
      </div>
      <p className="text-sm text-zinc-500 mt-4 text-center">
        {score === 100 
          ? "You are ready to apply!" 
          : "Upload more documents to increase readiness."}
      </p>
    </div>
  )
}
