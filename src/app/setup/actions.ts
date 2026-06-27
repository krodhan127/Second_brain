'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function completeProfileSetup(formData: FormData) {
  const supabase = await createClient()

  const updates = {
    first_name: formData.get('firstName'),
    last_name: formData.get('lastName'),
    college: formData.get('college'),
    branch: formData.get('branch'),
    semester: formData.get('semester'),
    goal: formData.get('goal'),
    setup_complete: true,
  }

  const { error } = await supabase.auth.updateUser({
    data: updates
  })

  if (error) {
    console.error("Profile setup error:", error)
    redirect('/setup?error=Could not update profile')
  }

  redirect('/dashboard')
}
