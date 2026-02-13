import React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Quote, QuotePayload } from "./quotes.types"

type EditQuoteDialogProps = {
  open: boolean
  busy: boolean
  errorMessage?: string
  quote: Quote | null
  onOpenChange: (open: boolean) => void
  onSubmit: (payload: QuotePayload) => void
}

function EditQuoteDialog({
  open,
  busy,
  errorMessage,
  quote,
  onOpenChange,
  onSubmit,
}: EditQuoteDialogProps) {
  const [author, setAuthor] = React.useState("")
  const [text, setText] = React.useState("")

  React.useEffect(() => {
    if (quote) {
      setAuthor(quote.author)
      setText(quote.text)
    }
  }, [quote])

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ author, text })
  }

  function handleClose() {
    if (busy) return
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Modifier la citation</DialogTitle>
          <DialogDescription>Mettez a jour l'auteur ou le texte.</DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-author">
              Auteur
            </label>
            <Input
              id="edit-author"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              disabled={busy}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="edit-text">
              Citation
            </label>
            <Textarea
              id="edit-text"
              value={text}
              onChange={(event) => setText(event.target.value)}
              disabled={busy}
            />
          </div>
          {errorMessage && (
            <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {errorMessage}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button type="button" variant="secondary" onClick={handleClose} disabled={busy}>
              Annuler
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? (
                <span className="flex items-center gap-2">
                  <Spinner size={14} />
                  Mise a jour...
                </span>
              ) : (
                "Mettre a jour"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { EditQuoteDialog }
