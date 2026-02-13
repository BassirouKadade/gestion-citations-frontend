export type Quote = {
  id: number
  author: string
  text: string
  createdAt: string
}

export type QuotePayload = Pick<Quote, "author" | "text">
