'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    console.error("Login error:", error)
    // In a real app, you'd pass this error back to the UI
    redirect('/login?error=Could not authenticate user')
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const signupData = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { data, error } = await supabase.auth.signUp(signupData)

  if (error) {
    console.error("Signup error:", error)
    redirect('/signup?error=Could not create user')
  }

  revalidatePath('/', 'layout')
  
  if (data.session) {
    redirect('/setup')
  } else {
    redirect('/signup?message=Check your email to confirm your account')
  }
}
