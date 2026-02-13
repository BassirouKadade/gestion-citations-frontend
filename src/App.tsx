import { useMemo, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { QuoteList } from "@/features/quotes/QuoteList"
import { AddQuoteDialog } from "@/features/quotes/AddQuoteDialog"
import { EditQuoteDialog } from "@/features/quotes/EditQuoteDialog"
import { createQuote, deleteQuote, fetchQuotes, updateQuote } from "@/features/quotes/quotes.api"
import type { Quote, QuotePayload } from "@/features/quotes/quotes.types"
import { Button } from "@/components/ui/button"

function App() {
  const queryClient = useQueryClient()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null)
  const [formError, setFormError] = useState<string | undefined>()
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("date-desc")
  const [notice, setNotice] = useState<string | undefined>()

  const {
    data: quotes = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["quotes"],
    queryFn: fetchQuotes,
  })

  const createMutation = useMutation({
    mutationFn: createQuote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] })
      setDialogOpen(false)
      setFormError(undefined)
      setNotice("Citation ajoutée.")
    },
    onError: (err) => {
      setFormError(err instanceof Error ? err.message : "Erreur inconnue.")
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: QuotePayload }) =>
      updateQuote(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] })
      setEditDialogOpen(false)
      setSelectedQuote(null)
      setFormError(undefined)
      setNotice("Citation mise à jour.")
    },
    onError: (err) => {
      setFormError(err instanceof Error ? err.message : "Erreur inconnue.")
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteQuote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] })
      setNotice("Citation supprimée.")
    },
    onError: (err) => {
      setNotice(err instanceof Error ? err.message : "Erreur inconnue.")
    },
  })

  const isBusy =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending

  const filteredQuotes = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    let result = quotes
    if (keyword) {
      result = result.filter(
        (quote) =>
          quote.author.toLowerCase().includes(keyword) ||
          quote.text.toLowerCase().includes(keyword)
      )
    }

    const sorted = [...result].sort((a, b) => {
      if (sort.startsWith("author")) {
        const compare = a.author.localeCompare(b.author, "fr")
        return sort.endsWith("desc") ? -compare : compare
      }

      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()
      return sort.endsWith("asc") ? dateA - dateB : dateB - dateA
    })

    return sorted
  }, [quotes, search, sort])

  function handleSubmit(payload: QuotePayload) {
    setFormError(undefined)
    setNotice(undefined)

    const trimmedAuthor = payload.author.trim()
    const trimmedText = payload.text.trim()

    if (!trimmedAuthor || !trimmedText) {
      setFormError("Auteur et texte sont requis.")
      return
    }

    createMutation.mutate({
      author: trimmedAuthor,
      text: trimmedText,
    })
  }

  function handleEditSubmit(payload: QuotePayload) {
    if (!selectedQuote) return
    setFormError(undefined)
    setNotice(undefined)

    const trimmedAuthor = payload.author.trim()
    const trimmedText = payload.text.trim()

    if (!trimmedAuthor || !trimmedText) {
      setFormError("Auteur et texte sont requis.")
      return
    }

    updateMutation.mutate({
      id: selectedQuote.id,
      payload: { author: trimmedAuthor, text: trimmedText },
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/40 via-background to-background text-foreground">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-10">
        <header className="rounded-2xl border border-border bg-card/60 p-6 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Citations
              </p>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Gestion des citations
              </h1>
              <p className="text-sm text-muted-foreground">
                Interface sobre et moderne pour un usage entreprise.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={() => setDialogOpen(true)}>Ajouter</Button>
            </div>
          </div>
          {notice && (
            <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
              {notice}
            </div>
          )}
        </header>

        <QuoteList
          quotes={filteredQuotes}
          isLoading={isLoading}
          isError={isError}
          errorMessage={error instanceof Error ? error.message : undefined}
          search={search}
          sort={sort}
          busy={isBusy}
          onSearchChange={setSearch}
          onSortChange={setSort}
          onEdit={(quote) => {
            setSelectedQuote(quote)
            setEditDialogOpen(true)
            setFormError(undefined)
          }}
          onDelete={(id) => deleteMutation.mutate(id)}
        />
      </div>

      <AddQuoteDialog
        open={dialogOpen}
        busy={isBusy}
        errorMessage={formError}
        onOpenChange={(open) => {
          setDialogOpen(open)
          if (!open) {
            setFormError(undefined)
          }
        }}
        onSubmit={handleSubmit}
      />

      <EditQuoteDialog
        open={editDialogOpen}
        busy={isBusy}
        errorMessage={formError}
        quote={selectedQuote}
        onOpenChange={(open) => {
          setEditDialogOpen(open)
          if (!open) {
            setSelectedQuote(null)
            setFormError(undefined)
          }
        }}
        onSubmit={handleEditSubmit}
      />
    </div>
  )
}

export default App
