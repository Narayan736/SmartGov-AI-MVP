import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function SchemesPage() {
  const supabase = await createClient()

  // Fetch all schemes ordered by benefit_value descending
  // Note: The original schema places priority_score on the applications table, 
  // not the schemes table. We order by the overarching benefit value.
  const { data: schemes, error } = await supabase
    .from('schemes')
    .select('*')
    .order('benefit_value', { ascending: false })

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="outline" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Scheme Explorer</h1>
          <p className="text-zinc-500 mt-1">Browse all available government schemes and financial grants.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-md">
          Error loading schemes: {error.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {schemes?.map((scheme) => (
          <Card key={scheme.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg leading-tight">{scheme.title}</CardTitle>
              <CardDescription className="line-clamp-2 mt-2">{scheme.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="bg-emerald-50 rounded-md p-4">
                <span className="block text-xs uppercase font-semibold text-emerald-800 tracking-wider">
                  Estimated Benefit
                </span>
                <span className="text-2xl font-bold text-emerald-600">
                  ₹{scheme.benefit_value?.toLocaleString() ?? 0}
                </span>
              </div>
            </CardContent>
            <CardFooter>
              <Link href={`/schemes/${scheme.id}`} className="w-full">
                <Button className="w-full" variant="outline">
                  View Details
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}

        {schemes?.length === 0 && (
          <div className="col-span-full py-12 text-center text-zinc-500 bg-white border rounded-lg">
            No schemes found in the directory.
          </div>
        )}
      </div>
    </div>
  )
}
