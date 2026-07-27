import { supabase } from '@/lib/supabase/client'
import type { ApiError } from '@/types/api.types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

export class ApiRequestError extends Error {
  code?: string
  status: number

  constructor(message: string, status: number, code?: string) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
    this.code = code
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const {
    data: { session },
  } = await supabase.auth.getSession()

  const headers = new Headers(init?.headers)
  headers.set('Content-Type', 'application/json')
  if (session?.access_token) {
    headers.set('Authorization', `Bearer ${session.access_token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  })

  if (!response.ok) {
    let message = response.statusText
    let code: string | undefined
    try {
      const body = (await response.json()) as ApiError
      message = body.error?.message ?? message
      code = body.error?.code
    } catch {
      // response had no JSON body — fall back to statusText
    }
    throw new ApiRequestError(message, response.status, code)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

export interface BlobResponse {
  blob: Blob
  headers: Headers
}

async function requestBlob(path: string, init?: RequestInit): Promise<BlobResponse> {
  const {
    data: { session },
  } = await supabase.auth.getSession()

  const headers = new Headers(init?.headers)
  if (session?.access_token) {
    headers.set('Authorization', `Bearer ${session.access_token}`)
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  })

  if (!response.ok) {
    let message = response.statusText
    let code: string | undefined
    try {
      const body = (await response.json()) as ApiError
      message = body.error?.message ?? message
      code = body.error?.code
    } catch {
      // response had no JSON body — fall back to statusText
    }
    throw new ApiRequestError(message, response.status, code)
  }

  return { blob: await response.blob(), headers: response.headers }
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path, { method: 'GET' }),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  patch: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PATCH', body: body ? JSON.stringify(body) : undefined }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  // Content-Type is intentionally left unset — the browser sets the multipart
  // boundary automatically when the body is a FormData instance.
  postFormForBlob: (path: string, formData: FormData) => requestBlob(path, { method: 'POST', body: formData }),
}
