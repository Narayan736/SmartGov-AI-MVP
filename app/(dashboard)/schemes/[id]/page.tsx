import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CheckCircle2, FileText, IndianRupee } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function SchemeDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: scheme, error } = await supabase
    .from('schemes')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !scheme) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
        <h2 className="text-3xl font-bold text-zinc-900 mb-2">Scheme Not Found</h2>
        <p className="text-zinc-500 mb-6">The scheme you are looking for does not exist or has been removed.</p>
        <Link href="/schemes">
          <Button variant="outline"><ArrowLeft className="mr-2 w-4 h-4" /> Back to Schemes</Button>
        </Link>
      </div>
    )
  }

  // Safely parse eligibility rules (it's JSONB in the DB, so it comes back as an object)
  const eligibilityRules = typeof scheme.eligibility_criteria === 'object' && scheme.eligibility_criteria !== null
    ? Object.entries(scheme.eligibility_criteria)
    : []

  // Ensure documents is an array
  const requiredDocuments = Array.isArray(scheme.required_documents)
    ? scheme.required_documents
    : []

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/schemes">
          <Button variant="outline" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">{scheme.title}</h1>
          <div className="flex items-center gap-2 mt-2">
            {/* Displaying a placeholder priority pill since priority_score maps to Applications in our schema */}
            <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2.5 py-0.5 rounded">
              High Priority Candidate
            </span>
            <span className="text-sm text-zinc-500">Government Grant</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-700 leading-relaxed whitespace-pre-wrap">
                {scheme.description || 'No description available for this scheme.'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Eligibility Rules</CardTitle>
              <CardDescription>Conditions required to qualify for this scheme.</CardDescription>
            </CardHeader>
            <CardContent>
              {eligibilityRules.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {eligibilityRules.map(([key, value], idx) => (
                    <li key={idx} className="flex flex-col bg-zinc-50 p-3 rounded-md border border-zinc-100">
                      <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-1">
                        {key.replace(/_/g, ' ')}
                      </span>
                      <span className="text-sm font-medium text-zinc-900">
                        {Array.isArray(value) ? value.join(', ') : String(value)}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-zinc-500">No specific eligibility rules defined.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-emerald-500/30 bg-emerald-50/50 shadow-emerald-100/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-emerald-900 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                <IndianRupee className="w-4 h-4" />
                Estimated Benefit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <span className="text-4xl font-extrabold text-emerald-600">
                ₹{Number(scheme.benefit_value || 0).toLocaleString()}
              </span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-zinc-500" />
                Required Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              {requiredDocuments.length > 0 ? (
                <ul className="space-y-3">
                  {requiredDocuments.map((doc: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      <span className="text-sm text-zinc-700">{doc}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-zinc-500">No documents required.</p>
              )}
            </CardContent>
          </Card>

          <div className="flex flex-col gap-3">
            <Link href="/dashboard" className="w-full">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" size="lg">
                Add to My Applications
              </Button>
            </Link>
            <Link href="/schemes" className="w-full">
              <Button variant="outline" className="w-full" size="lg">
                Back to Schemes
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
