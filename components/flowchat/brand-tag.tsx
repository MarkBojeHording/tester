import type { LucideIcon } from "lucide-react"
import {
  FileText,
  Sheet,
  Hash,
  CreditCard,
  Mail,
  CalendarClock,
  Clock,
  Table2,
} from "lucide-react"

type Brand = {
  label: string
  color: string
  fg: string
  icon: LucideIcon
}

export const brands: Record<string, Brand> = {
  typeform: { label: "Typeform", color: "#262627", fg: "#ffffff", icon: FileText },
  sheets: { label: "Google Sheets", color: "#0F9D58", fg: "#ffffff", icon: Sheet },
  slack: { label: "Slack", color: "#4A154B", fg: "#ffffff", icon: Hash },
  stripe: { label: "Stripe", color: "#635BFF", fg: "#ffffff", icon: CreditCard },
  gmail: { label: "Gmail", color: "#EA4335", fg: "#ffffff", icon: Mail },
  calendly: { label: "Calendly", color: "#006BFF", fg: "#ffffff", icon: CalendarClock },
  airtable: { label: "Airtable", color: "#F5820D", fg: "#ffffff", icon: Table2 },
  schedule: { label: "Schedule", color: "#E8A020", fg: "#20160a", icon: Clock },
}

export function BrandIcon({
  brand,
  size = 20,
  className = "",
}: {
  brand: keyof typeof brands
  size?: number
  className?: string
}) {
  const b = brands[brand]
  const Icon = b.icon
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-md ${className}`}
      style={{ backgroundColor: b.color, width: size + 8, height: size + 8 }}
      aria-hidden="true"
    >
      <Icon size={size * 0.68} color={b.fg} strokeWidth={2.25} />
    </span>
  )
}

export function BrandTag({ brand }: { brand: keyof typeof brands }) {
  const b = brands[brand]
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground/80">
      <BrandIcon brand={brand} size={14} />
      {b.label}
    </span>
  )
}
