import { ArrowRight } from "lucide-react"
import { Reveal } from "./reveal"
import { BrandIcon, brands } from "./brand-tag"

type Automation = {
  name: string
  desc: string
  flow: (keyof typeof brands)[]
}

const automations: Automation[] = [
  {
    name: "Save leads automatically",
    desc: "Every form submission lands in a spreadsheet and pings your team.",
    flow: ["typeform", "sheets", "slack"],
  },
  {
    name: "Payment notifications",
    desc: "Get an alert the second money hits your account.",
    flow: ["stripe", "slack", "gmail"],
  },
  {
    name: "Booking confirmations",
    desc: "Send a warm prep email the moment a call is booked.",
    flow: ["calendly", "gmail"],
  },
  {
    name: "Weekly team reminders",
    desc: "A friendly nudge in Slack, on schedule, without fail.",
    flow: ["schedule", "slack"],
  },
  {
    name: "Automated reports",
    desc: "Turn your spreadsheet into a tidy email digest each week.",
    flow: ["sheets", "gmail"],
  },
  {
    name: "Client onboarding",
    desc: "New client added? Kick off the welcome sequence instantly.",
    flow: ["airtable", "gmail"],
  },
]

export function ExamplesSection() {
  return (
    <section id="examples" className="border-y border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
        <Reveal>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            See what&apos;s possible.
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Real automations people set up in minutes — just by describing them.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {automations.map((a, i) => (
            <Reveal key={a.name} delay={(i % 3) * 0.08}>
              <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-gold/50">
                <h3 className="text-lg font-semibold tracking-tight">{a.name}</h3>
                <p className="mt-2 flex-1 text-pretty leading-relaxed text-muted-foreground">
                  {a.desc}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  {a.flow.map((brand, idx) => (
                    <div key={brand} className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/60 py-1 pl-1 pr-2.5 text-xs font-medium text-foreground/80">
                        <BrandIcon brand={brand} size={14} />
                        {brands[brand].label}
                      </span>
                      {idx < a.flow.length - 1 && (
                        <ArrowRight size={12} className="text-muted-foreground/60" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm font-medium text-muted-foreground">
            More automations added every week.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
