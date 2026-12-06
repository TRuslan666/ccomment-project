import type { User } from '@/entities/user'
import { apiRequest } from '@/shared/api/client'
import { tokenStorage, type Tokens } from '@/shared/api/tokenStorage'
import type { LoginFormValues } from '../model/types'

interface LoginResponse extends Tokens {
  token_type: string
}

export type LoginResult =
  | { ok: true; user: User }
  | { ok: false; reason: 'invalid_credentials' | 'server_error' }

export async function login({ email, password }: LoginFormValues): Promise<LoginResult> {
  try {
    const tokens = await apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })

    tokenStorage.saveTokens(tokens)

    const user = await apiRequest<User>('/auth/me', {
      headers: {
        Authorization: `Bearer ${tokens.access_token}`,
      },
    })

    return { ok: true, user }
  } catch (error) {
    tokenStorage.clearTokens()

    if (
      typeof error === 'object' &&
      error !== null &&
      'status' in error &&
      error.status === 401
    ) {
      return { ok: false, reason: 'invalid_credentials' }
    }

    return { ok: false, reason: 'server_error' }
  }
}
