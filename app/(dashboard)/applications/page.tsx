import { createClient } from '@/lib/supabase/server'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ApplicationsPage() {
  const supabase = await createClient()

  // Get the authenticated user
  const { data: { user } } = await supabase.auth.getUser()

  // Deterministic query: only columns that actually exist in the applications table
  const { data: applications, error } = await supabase
    .from('applications')
    .select(`
      id,
      status,
      created_at,
      schemes (
        title,
        benefit_value
      )
    `)
    .eq('profile_id', user?.id)
    .order('created_at', { ascending: false })

  const formatStatus = (status: string) => {
    switch(status) {
      case 'draft': return 'Draft'
      case 'in_progress': return 'In Progress'
      case 'submitted': return 'Submitted'
      case 'approved': return 'Approved'
      case 'rejected': return 'Rejected'
      default: return status
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'draft': return 'bg-zinc-100 text-zinc-700'
      case 'in_progress': return 'bg-blue-50 text-blue-700'
      case 'submitted': return 'bg-amber-50 text-amber-700'
      case 'approved': return 'bg-emerald-50 text-emerald-700'
      case 'rejected': return 'bg-red-50 text-red-700'
      default: return 'bg-zinc-100 text-zinc-700'
    }
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="outline" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Applications Tracker</h1>
          <p className="text-zinc-500 mt-1">Track the status of your government scheme applications.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-md">
          Error loading applications: {error.message}
        </div>
      )}

      <Card>
        <CardContent className="p-0">
          {applications && applications.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-zinc-500 uppercase bg-zinc-50/50 border-b">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Scheme Name</th>
                    <th className="px-6 py-4 font-semibold">Est. Benefit</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Applied On</th>
                    <th className="px-6 py-4 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100">
                  {applications.map((app: any) => (
                    <tr key={app.id} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-zinc-900">
                        {app.schemes?.title || 'Unknown Scheme'}
                      </td>
                      <td className="px-6 py-4 font-medium text-emerald-600">
                        ₹{Number(app.schemes?.benefit_value || 0).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(app.status)}`}>
                          {formatStatus(app.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-zinc-500">
                        {app.created_at ? new Date(app.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link href={`/applications/${app.id}`}>
                          <Button size="sm" variant="ghost" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50">
                            Continue <ArrowRight className="ml-2 w-4 h-4" />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-2">No active applications</h3>
              <p className="text-zinc-500 max-w-md mb-6">
                You haven't started any scheme applications yet. Head over to the Scheme Explorer or use the AI Optimizer to find the best grants for your profile.
              </p>
              <div className="flex gap-4">
                <Link href="/schemes">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    Browse Schemes
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
