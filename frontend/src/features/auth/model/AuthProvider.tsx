import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import type { User } from '@/entities/user'
import { apiRequest, ApiError } from '@/shared/api/client'
import { tokenStorage, type Tokens } from '@/shared/api/tokenStorage'

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  setUser: (user: User | null) => void
  logout: () => Promise<void>
}

interface RefreshResponse extends Tokens {
  token_type: string
}

const AuthContext = createContext<AuthContextValue | null>(null)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function restoreSession() {
      const accessToken = tokenStorage.getAccessToken()
      const refreshToken = tokenStorage.getRefreshToken()

      if (!accessToken && !refreshToken) {
        setIsLoading(false)
        return
      }

      try {
        let currentUser: User | null = null

        if (accessToken) {
          try {
            currentUser = await apiRequest<User>('/auth/me', {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            })
          } catch (error) {
            if (!(error instanceof ApiError) || error.status !== 401) {
              throw error
            }
          }
        }

        if (!currentUser && refreshToken) {
          const tokens = await apiRequest<RefreshResponse>('/auth/refresh', {
            method: 'POST',
            body: JSON.stringify({ refresh_token: refreshToken }),
          })

          tokenStorage.saveTokens(tokens)

          currentUser = await apiRequest<User>('/auth/me', {
            headers: {
              Authorization: `Bearer ${tokens.access_token}`,
            },
          })
        }

        if (!currentUser) {
          throw new Error('Не удалось восстановить сессию')
        }

        if (!cancelled) {
          setUser(currentUser)
        }
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          tokenStorage.clearTokens()
        }

        if (!cancelled) {
          setUser(null)
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    restoreSession()

    return () => {
      cancelled = true
    }
  }, [])

  async function logout() {
    const accessToken = tokenStorage.getAccessToken()
    const refreshToken = tokenStorage.getRefreshToken()

    try {
      if (accessToken && refreshToken) {
        await apiRequest<void>('/auth/logout', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ refresh_token: refreshToken }),
        })
      }
    } finally {
      tokenStorage.clearTokens()
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        setUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth должен использоваться внутри AuthProvider')
  }

  return context
}
