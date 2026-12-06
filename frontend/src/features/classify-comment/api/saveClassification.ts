
import type { ClassificationResult, HistoryItem } from '@/entities/classification'
import { apiRequest } from '@/shared/api/client'
import { tokenStorage } from '@/shared/api/tokenStorage'

interface CommentResponse {
  id: number
  user_id: number
  text: string
  created_at: string
}

interface ClassificationResponse {
  id: number
  comment_id: number
  sentiment: ClassificationResult['sentiment']
  confidence: number
  model_name: string
  created_at: string
}

export async function saveClassification(
  result: ClassificationResult,
): Promise<HistoryItem> {
  const accessToken = tokenStorage.getAccessToken()

  if (!accessToken) {
    throw new Error('Необходимо войти в аккаунт')
  }

  const headers = {
    Authorization: `Bearer ${accessToken}`,
  }

  const comment = await apiRequest<CommentResponse>('/comments', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      text: result.text,
    }),
  })

  // Затем сохраняем результат классификации
  const classification = await apiRequest<ClassificationResponse>(
    `/comments/${comment.id}/classification`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({
        sentiment: result.sentiment,
        confidence: result.confidence,
        model_name: 'demo-keywords',
      }),
    },
  )

  return {
    id: comment.id,
    text: comment.text,
    sentiment: classification.sentiment,
    confidence: classification.confidence,
    createdAt: comment.created_at,
  }
}
