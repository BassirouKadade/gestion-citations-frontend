import type { Quote, QuotePayload } from "./quotes.types"

const env = import.meta.env as ImportMetaEnv & {
  REACT_APP_API_URL?: string
}

const apiBaseUrl =
  env.VITE_API_URL ?? env.REACT_APP_API_URL ?? "http://localhost:3000/api"

const apiUrl = `${apiBaseUrl}/quotes`

async function parseError(response: Response) {
  try {
    const body = (await response.json()) as { message?: string | string[] }
    if (Array.isArray(body?.message)) {
      return body.message.join(" ")
    }
    return body?.message ?? "Erreur serveur."
  } catch {
    return "Erreur serveur."
  }
}

export async function fetchQuotes(): Promise<Quote[]> {
  const response = await fetch(apiUrl)
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}

export async function createQuote(payload: QuotePayload) {
  const response = await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}

export async function updateQuote(id: number, payload: QuotePayload) {
  const response = await fetch(`${apiUrl}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}

export async function deleteQuote(id: number) {
  const response = await fetch(`${apiUrl}/${id}`, { method: "DELETE" })
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}
