'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Sparkles, Loader2 } from 'lucide-react'
import { createBrowserClient } from '@supabase/ssr'
import { useRouter } from 'next/navigation'

interface PriorityCardProps {
  title?: string
  explanation?: string
  benefit?: number
  steps?: string[]
  schemeIds?: string[]
}

export function PriorityCard({ 
  title = "AI Recommended Synergy", 
  explanation = "We are still analyzing your profile to find the optimal scheme combinations.", 
  benefit = 0, 
  steps = [],
  schemeIds = []
}: PriorityCardProps) {
  const [isApplying, setIsApplying] = useState(false)
  const router = useRouter()
  
  // Safe fallbacks to prevent runtime crashes
  const safeBenefit = Number(benefit || 0).toLocaleString()
  const safeSteps = Array.isArray(steps) ? steps : []
  const safeTitle = title || "AI Recommended Synergy"
  const safeExplanation = explanation || "We are still analyzing your profile to find the optimal scheme combinations."
  const safeSchemeIds = Array.isArray(schemeIds) ? schemeIds : []

  const handleApply = async () => {
    if (!schemeIds || schemeIds.length === 0) return;
    setIsApplying(true);

    const supabase = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert("You must be logged in.");
      setIsApplying(false);
      return;
    }

    // 1. Fetch the correct profile ID (checking both common schema layouts)
    let { data: profile } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', user.id)
      .single();

    if (!profile) {
      const { data: altProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', user.id)
        .single();
      profile = altProfile;
    }

    if (!profile) {
      alert("CRITICAL: No profile exists for this user. Please go to your Supabase Dashboard -> Table Editor -> 'profiles' and manually insert a row for this user.");
      setIsApplying(false);
      return;
    }

    // 2. Insert with the actual profile.id
    const applicationsToInsert = schemeIds.map(id => ({
      profile_id: profile.id,
      scheme_id: id,
      status: 'In Progress'
    }));

    const { error } = await supabase.from('applications').insert(applicationsToInsert);

    if (error) {
      alert(`Supabase Error: ${error.message}`);
      setIsApplying(false);
      return;
    }

    router.push('/applications');
    router.refresh();
  };

  return (
    <Card className="border-emerald-500/50 bg-emerald-50/50 shadow-emerald-100 shadow-lg">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-emerald-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            {safeTitle}
          </CardTitle>
          <span className="font-bold text-lg text-emerald-700">₹{safeBenefit}</span>
        </div>
        <CardDescription className="text-emerald-800 font-medium">AI Recommended Synergy</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-zinc-700 leading-relaxed">{safeExplanation}</p>
        
        {safeSteps.length > 0 && (
          <div className="bg-white rounded-md p-3 border border-emerald-100">
            <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Next Steps</h4>
            <ul className="text-sm space-y-1 text-zinc-700 list-disc pl-4">
              {safeSteps.map((step, idx) => (
                <li key={idx}>{step || "Complete the next application stage."}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
          onClick={handleApply}
          disabled={isApplying || safeSchemeIds.length === 0}
        >
          {isApplying ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Applying...
            </>
          ) : (
            "Apply for this Synergy"
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
