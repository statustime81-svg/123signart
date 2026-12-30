import { getSupabaseClient } from '../lib/supabase'

export interface EnquiryData {
  name: string
  phone: string
  service: string
  size?: string
  message: string
}

export async function createEnquiry(data: EnquiryData) {
  const supabase = getSupabaseClient()

  const { error } = await supabase
    .from('enquiries')
    .insert([
      {
        name: data.name.trim(),
        phone: data.phone.trim(),
        service: data.service,
        size: data.size?.trim() || null,
        message: data.message.trim(),
      },
    ])

  if (error) {
    throw error
  }

  return { success: true }
}