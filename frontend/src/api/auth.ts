import type { Me } from '../types'
import { ApiError, apiFetch } from './client'

export async function fetchCurrentUser(): Promise<Me | null> {
  try {
    return await apiFetch<Me>('/api/me')
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null
    }
    throw error
  }
}

export function login(): void {
  window.location.href = '/oauth2/authorization/keycloak'
}

export async function logout(): Promise<void> {
  const { logoutUrl } = await apiFetch<{ logoutUrl: string }>('/logout', { method: 'POST' })
  window.location.href = logoutUrl
}