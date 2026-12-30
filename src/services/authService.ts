import { getSupabaseClient } from '../lib/supabase'

export async function adminLogin(email: string, password: string) {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw error
  }

  // Verify whether this authenticated user is an authorised admin.
  const { data: isAdmin, error: adminError } = await supabase.rpc('is_admin')

  if (adminError || !isAdmin) {
    await supabase.auth.signOut()
    throw new Error('You are not authorised to access the admin panel.')
  }

  return data.user
}

export async function adminLogout() {
  const supabase = getSupabaseClient()

  const { error } = await supabase.auth.signOut()

  if (error) {
    throw error
  }
}

export async function checkAdminSession() {
  const supabase = getSupabaseClient()

  const { data: { session }, error } = await supabase.auth.getSession()

  if (error || !session) {
    return false
  }

  const { data: isAdmin, error: adminError } = await supabase.rpc('is_admin')

  if (adminError || !isAdmin) {
    await supabase.auth.signOut()
    return false
  }

  return true
}