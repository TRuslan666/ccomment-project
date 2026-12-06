import type { HistoryItem, Sentiment } from '@/entities/classification'
import { apiRequest } from '@/shared/api/client'
import { tokenStorage } from '@/shared/api/tokenStorage'

interface ClassificationResponse {
  id: number
  comment_id: number
  sentiment: Sentiment
  confidence: number
  model_name: string
  created_at: string
}

interface CommentResponse {
  id: number
  user_id: number
  text: string
  created_at: string
  classification: ClassificationResponse | null
}

export async function loadHistory(): Promise<HistoryItem[]> {
  const accessToken = tokenStorage.getAccessToken()

  if (!accessToken) {
    throw new Error('Необходимо войти в аккаунт')
  }

  const comments = await apiRequest<CommentResponse[]>('/comments', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  return comments
    .filter(
      (comment): comment is CommentResponse & {
        classification: ClassificationResponse
      } => comment.classification !== null,
    )
    .map((comment) => ({
      id: comment.id,
      text: comment.text,
      sentiment: comment.classification.sentiment,
      confidence: comment.classification.confidence,
      createdAt: comment.created_at,
    }))
}
