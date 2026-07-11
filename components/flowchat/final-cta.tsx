import { ArrowRight, Sparkles } from "lucide-react"
import { Reveal } from "./reveal"

export function FinalCta() {
  return (
    <section className="border-t border-border/60 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-3xl px-5 py-24 text-center lg:py-32">
        <Reveal>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 px-3 py-1 text-xs font-medium text-primary-foreground/70">
            <Sparkles size={13} className="text-gold" />
            Describe it once. It runs forever.
          </span>
          <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Stop doing it manually.
            <br />
            <span className="font-serif text-gold italic">Start today.</span>
          </h2>

          <div className="mt-9 flex justify-center">
            <a
              href="#"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground transition-transform hover:-translate-y-0.5"
            >
              Start for free
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <p className="mt-4 text-sm text-primary-foreground/60">
            Takes 3 minutes to set up your first automation.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
