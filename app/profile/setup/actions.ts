'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function createProfile(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const profileData = {
    user_id: user.id,
    full_name: formData.get('full_name') as string,
    state: formData.get('state') as string,
    district: formData.get('district') as string,
    farm_size_acres: parseFloat(formData.get('farm_size_acres') as string),
    annual_income: parseFloat(formData.get('annual_income') as string),
    farming_type: (formData.get('farming_type') as string).split(',').map(s => s.trim()),
    social_category: formData.get('social_category') as string,
  }

  const { error } = await supabase
    .from('profiles')
    .insert([profileData])

  if (error) {
    redirect('/profile/setup?error=' + error.message)
  }

  redirect('/dashboard')
}
