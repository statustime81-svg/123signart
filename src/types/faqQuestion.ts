export type FAQQuestionStatus = 'new' | 'in_progress' | 'answered'

export interface FAQQuestion {
  id: string
  question: string
  answer: string | null
  status: FAQQuestionStatus
  created_at: string
  updated_at: string
  answered_at: string | null
}

export interface FAQQuestionUpdate {
  status: FAQQuestionStatus
  answer: string
}
