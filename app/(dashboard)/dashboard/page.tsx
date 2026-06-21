'use client'

import { useState, useEffect } from 'react'
import { ReadinessDial } from '@/components/dashboard/readiness-dial'
import { SynergyGraph } from '@/components/dashboard/synergy-graph'
import { PriorityCard } from '@/components/dashboard/priority-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'
import { createBrowserClient } from '@supabase/ssr'
import { useRouter } from 'next/navigation'

// Mock profile for MVP Demo (this would come from the profiles table in production)
const MOCK_PROFILE = {
  farm_size_acres: 2.5,
  annual_income: 120000,
  farming_type: ["Organic", "Cash Crop"],
  social_category: "General",
  state: "Maharashtra"
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(false)
  const [optimization, setOptimization] = useState<any>(null)
  const [schemes, setSchemes] = useState<any[]>([])
  const router = useRouter()

  // Fetch real schemes with UUIDs from Supabase on mount
  useEffect(() => {
    async function fetchSchemes() {
      const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      )
      const { data } = await supabase
        .from('schemes')
        .select('id, title, benefit_value')
        .order('benefit_value', { ascending: false })
        .limit(10)
      
      if (data && data.length > 0) {
        setSchemes(data)
      }
    }
    fetchSchemes()
  }, [])

  const handleOptimize = async () => {
    if (schemes.length === 0) {
      alert('No schemes loaded from the database yet. Please wait and try again.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/optimize-schemes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: MOCK_PROFILE,
          schemes: schemes,
          uploadedDocuments: ["Aadhar Card"]
        })
      })
      const data = await res.json()
      setOptimization(data)

      // Persist the AI readiness score to the database
      if (data.updated_readiness_score != null) {
        const supabase = createBrowserClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
        )
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          await supabase
            .from('profiles')
            .update({ readiness_score: data.updated_readiness_score })
            .eq('id', user.id)
          router.refresh()
        }
      }
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Farmer Dashboard</h1>
          <p className="text-zinc-500 mt-1">Welcome back. Let's optimize your scheme applications.</p>
        </div>
        <Button onClick={handleOptimize} disabled={loading} size="lg" className="bg-emerald-600 hover:bg-emerald-700">
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
          Optimize My Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Application Readiness</CardTitle>
            <CardDescription>Based on your uploaded documents.</CardDescription>
          </CardHeader>
          <CardContent>
            <ReadinessDial score={optimization?.updated_readiness_score || 25} />
          </CardContent>
        </Card>

        {optimization ? (
          <div className="col-span-2 space-y-6">
            <PriorityCard 
              title="Optimal Synergy Found" 
              explanation={optimization.synergy_explanation}
              benefit={optimization.total_financial_benefit}
              steps={optimization.actionable_next_steps}
              schemeIds={optimization.recommended_scheme_ids}
            />
            <SynergyGraph data={[
              { name: 'Base', benefit: 6000 },
              { name: 'With Solar', benefit: 91000 },
              { name: 'Optimized', benefit: optimization.total_financial_benefit || 136000 }
            ]} />
          </div>
        ) : (
          <Card className="col-span-2 flex items-center justify-center bg-emerald-50/30 border-dashed border-2">
            <div className="text-center p-8">
              <h3 className="text-lg font-medium text-emerald-900 mb-2">Unlock Your Potential</h3>
              <p className="text-emerald-700/70 max-w-md">
                Click the "Optimize My Profile" button to let the SmartGov AI Engine analyze your profile and find hidden synergies.
              </p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
