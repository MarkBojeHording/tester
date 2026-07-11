import { Sparkles } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row">
        <div className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <Sparkles size={16} className="text-gold" />
          </span>
          Flowchat
        </div>
        <p className="text-sm text-muted-foreground">
          The only automation tool built for people who gave up on automation tools.
        </p>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Flowchat
        </p>
      </div>
    </footer>
  )
}
