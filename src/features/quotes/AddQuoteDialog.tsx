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
import type { QuotePayload } from "./quotes.types"

type AddQuoteDialogProps = {
  open: boolean
  busy: boolean
  errorMessage?: string
  onOpenChange: (open: boolean) => void
  onSubmit: (payload: QuotePayload) => void
}

function AddQuoteDialog({
  open,
  busy,
  errorMessage,
  onOpenChange,
  onSubmit,
}: AddQuoteDialogProps) {
  const [author, setAuthor] = React.useState("")
  const [text, setText] = React.useState("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ author, text })
  }

  React.useEffect(() => {
    if (!open) {
      setAuthor("")
      setText("")
    }
  }, [open])

  function handleClose() {
    if (busy) return
    setAuthor("")
    setText("")
    onOpenChange(false)
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      handleClose()
      return
    }
    onOpenChange(true)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ajouter une citation</DialogTitle>
          <DialogDescription>
            Saisissez un auteur et un texte pour enrichir la liste.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="author">
              Auteur
            </label>
            <Input
              id="author"
              placeholder="Ex. Maya Angelou"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              disabled={busy}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="text">
              Citation
            </label>
            <Textarea
              id="text"
              placeholder="Écrivez la citation ici..."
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
                  Ajout...
                </span>
              ) : (
                "Ajouter"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { AddQuoteDialog }
