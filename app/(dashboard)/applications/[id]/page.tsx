'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Circle } from 'lucide-react'
import { Progress } from '@/components/ui/progress'

const REQUIRED_DOCS = [
  { id: '1', name: 'Aadhar Card', uploaded: true },
  { id: '2', name: 'Land Record (7/12 Extract)', uploaded: false },
  { id: '3', name: 'Income Certificate', uploaded: false },
  { id: '4', name: 'Bank Account Passbook', uploaded: true }
]

export default function ApplicationChecklistPage() {
  const [docs, setDocs] = useState(REQUIRED_DOCS)

  const toggleUpload = (id: string) => {
    setDocs(docs.map(doc => doc.id === id ? { ...doc, uploaded: !doc.uploaded } : doc))
  }

  const uploadedCount = docs.filter(d => d.uploaded).length
  const progress = Math.round((uploadedCount / docs.length) * 100)

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900">Application Document Checklist</h1>
        <p className="text-zinc-500 mt-1">Complete these requirements to apply for your recommended schemes.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center mb-2">
            <CardTitle>Overall Readiness</CardTitle>
            <span className="font-bold text-emerald-600">{progress}%</span>
          </div>
          <Progress value={progress} className="h-3 bg-zinc-100 [&>div]:bg-emerald-500" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {docs.map(doc => (
              <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg bg-white">
                <div className="flex items-center gap-3">
                  {doc.uploaded ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-zinc-300" />
                  )}
                  <div>
                    <h4 className="font-medium text-zinc-900">{doc.name}</h4>
                    <p className="text-sm text-zinc-500">{doc.uploaded ? 'Uploaded & Verified' : 'Pending Upload'}</p>
                  </div>
                </div>
                <Button 
                  variant={doc.uploaded ? "outline" : "default"} 
                  className={doc.uploaded ? "" : "bg-emerald-600 hover:bg-emerald-700"}
                  onClick={() => toggleUpload(doc.id)}
                >
                  {doc.uploaded ? 'Re-upload' : 'Upload Document'}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
