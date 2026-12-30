import { getSupabaseClient } from '../lib/supabase'
import type { Enquiry, EnquiryStatus } from '../types/enquiry'

export async function getAllEnquiries(): Promise<Enquiry[]> {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return (data ?? []) as Enquiry[]
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<void> {
  const supabase = getSupabaseClient()

  const { error } = await supabase
    .from('enquiries')
    .update({ status })
    .eq('id', id)

  if (error) {
    throw error
  }
}