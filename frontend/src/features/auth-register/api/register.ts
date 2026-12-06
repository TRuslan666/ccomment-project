import type { User } from '@/entities/user'
import { apiRequest, ApiError } from '@/shared/api/client'
import type { RegisterFormValues } from '../model/types'

export type RegisterResult =
  | { ok: true; user: User }
  | { ok: false; reason: 'email_taken' | 'server_error' }

export async function register({
  name,
  email,
  password,
}: RegisterFormValues): Promise<RegisterResult> {
  try {
    const user = await apiRequest<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      }),
    })

    return { ok: true, user }
  } catch (error) {
    if (error instanceof ApiError && error.status === 409) {
      return { ok: false, reason: 'email_taken' }
    }

    return { ok: false, reason: 'server_error' }
  }
}
