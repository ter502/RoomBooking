export class ApiError extends Error {
  readonly status: number
  readonly detail?: string
  readonly errors?: Record<string, string>

  constructor(status: number, message: string, detail?: string, errors?: Record<string, string>) {
    super(message)
    this.status = status
    this.detail = detail
    this.errors = errors
  }
}

function readCookie(name: string): string | undefined {
  return document.cookie
    .split('; ')
    .find((cookie) => cookie.startsWith(`${name}=`))
    ?.split('=')[1]
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? 'GET').toUpperCase()
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')
  if (init.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  if (method !== 'GET' && method !== 'HEAD') {
    const csrfToken = readCookie('XSRF-TOKEN')
    if (csrfToken) {
      headers.set('X-XSRF-TOKEN', decodeURIComponent(csrfToken))
    }
  }

  const response = await fetch(path, { ...init, method, headers })

  if (!response.ok) {
    let problem: { title?: string; detail?: string; errors?: Record<string, string> } = {}
    try {
      problem = await response.json()
    } catch {
      // 例如 401 沒有回應內容
    }
    throw new ApiError(response.status, problem.title ?? response.statusText, problem.detail, problem.errors)
  }

  if (response.status === 204) {
    return undefined as T
  }
  return (await response.json()) as T
}