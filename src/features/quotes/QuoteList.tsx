import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import type { Quote } from "./quotes.types"

type QuoteListProps = {
  quotes: Quote[]
  isLoading: boolean
  isError: boolean
  errorMessage?: string
  search: string
  sort: string
  busy: boolean
  onSearchChange: (value: string) => void
  onSortChange: (value: string) => void
  onEdit: (quote: Quote) => void
  onDelete: (id: number) => void
}

function QuoteList({
  quotes,
  isLoading,
  isError,
  errorMessage,
  search,
  sort,
  busy,
  onSearchChange,
  onSortChange,
  onEdit,
  onDelete,
}: QuoteListProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle>Liste des citations</CardTitle>
            <p className="text-sm text-muted-foreground">
              {quotes.length} citation{quotes.length > 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Input
              placeholder="Rechercher..."
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              className="w-44"
            />
            <select
              className="h-9 rounded-md border border-input bg-background px-3 text-sm shadow-xs focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              value={sort}
              onChange={(event) => onSortChange(event.target.value)}
            >
              <option value="date-desc">Date (recent)</option>
              <option value="date-asc">Date (ancien)</option>
              <option value="author-asc">Auteur (A-Z)</option>
              <option value="author-desc">Auteur (Z-A)</option>
            </select>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isError && (
          <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {errorMessage ?? "Erreur de chargement."}
          </div>
        )}
        {isLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner size={16} />
            Chargement des citations...
          </div>
        ) : quotes.length === 0 ? (
          <div className="rounded-md border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
            Aucune citation disponible pour le moment.
          </div>
        ) : (
          quotes.map((quote) => (
            <article
              key={quote.id}
              className="rounded-lg border border-border bg-background px-4 py-4 shadow-xs"
            >
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                {new Date(quote.createdAt).toLocaleDateString("fr-FR", {
                  dateStyle: "medium",
                })}
              </p>
              <p className="mt-2 text-sm font-semibold">{quote.author}</p>
              <p className="mt-1 text-sm text-foreground">{quote.text}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" variant="secondary" onClick={() => onEdit(quote)} disabled={busy}>
                  Modifier
                </Button>
                <Button size="sm" variant="destructive" onClick={() => onDelete(quote.id)} disabled={busy}>
                  {busy ? (
                    <span className="flex items-center gap-2">
                      <Spinner size={12} />
                      Suppression...
                    </span>
                  ) : (
                    "Supprimer"
                  )}
                </Button>
              </div>
            </article>
          ))
        )}
      </CardContent>
    </Card>
  )
}

export { QuoteList }
