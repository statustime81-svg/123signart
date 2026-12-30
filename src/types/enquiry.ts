export type EnquiryStatus = 'new' | 'contacted' | 'completed'

export interface Enquiry {
  id: string
  name: string
  phone: string
  service: string
  size: string | null
  message: string
  status: EnquiryStatus
  created_at: string
}