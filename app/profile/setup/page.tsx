import { createProfile } from './actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default async function ProfileSetupPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-zinc-50">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Farmer Profile Setup</CardTitle>
          <CardDescription>Tell us about your farm to find the best schemes.</CardDescription>
        </CardHeader>
        <form action={createProfile}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input id="full_name" name="full_name" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input id="state" name="state" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="district">District</Label>
                <Input id="district" name="district" required />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="farm_size_acres">Farm Size (Acres)</Label>
                <Input id="farm_size_acres" name="farm_size_acres" type="number" step="0.1" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="annual_income">Annual Income (₹)</Label>
                <Input id="annual_income" name="annual_income" type="number" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="farming_type">Farming Types (Comma separated)</Label>
              <Input id="farming_type" name="farming_type" placeholder="e.g., Organic, Cash Crop" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="social_category">Social Category</Label>
              <Input id="social_category" name="social_category" placeholder="General/SC/ST/OBC" required />
            </div>
            {params?.error && (
              <p className="text-sm text-red-500">{params.error}</p>
            )}
          </CardContent>
          <CardFooter>
            <Button className="w-full" type="submit">Save Profile & Continue</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
