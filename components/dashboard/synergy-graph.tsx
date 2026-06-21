'use client'

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

export function SynergyGraph({ data }: { data: any[] }) {
  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Scheme Synergy Analysis</CardTitle>
        <CardDescription>Visualizing combined financial benefits over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center overflow-x-auto">
          <BarChart width={600} height={300} data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="benefit" fill="#10b981" />
          </BarChart>
        </div>
      </CardContent>
    </Card>
  )
}
