import { getSupabaseClient } from '../lib/supabase'
import type { FAQQuestion, FAQQuestionUpdate } from '../types/faqQuestion'

/** Public form: anonymous visitors can submit a question. */
export async function createFAQQuestion(question: string): Promise<void> {
  const cleanQuestion = question.trim()

  if (cleanQuestion.length < 5) {
    throw new Error('Please enter a question with at least 5 characters.')
  }

  if (cleanQuestion.length > 1000) {
    throw new Error('Your question is too long. Please keep it under 1000 characters.')
  }

  const supabase = getSupabaseClient()
  const { error } = await supabase.from('faq_questions').insert({
    question: cleanQuestion,
  })

  if (error) throw error
}

/** Admin only: RLS checks the signed-in user's is_admin() permission. */
export async function getAllFAQQuestions(): Promise<FAQQuestion[]> {
  const supabase = getSupabaseClient()
  const { data, error } = await supabase
    .from('faq_questions')
    .select('id, question, answer, status, created_at, updated_at, answered_at')
    .order('created_at', { ascending: false })

  if (error) throw error
  return (data ?? []) as FAQQuestion[]
}

/** Admin only: persist the review status and optional answer. */
export async function updateFAQQuestion(
  id: string,
  update: FAQQuestionUpdate,
): Promise<void> {
  const supabase = getSupabaseClient()
  const answer = update.answer.trim()
  const status = answer && update.status === 'new' ? 'in_progress' : update.status

  const { error } = await supabase
    .from('faq_questions')
    .update({
      status,
      answer: answer || null,
      answered_at: status === 'answered' ? new Date().toISOString() : null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)

  if (error) throw error
}
