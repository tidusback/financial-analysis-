import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Support Tickets' }

export default function TicketsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Support Tickets</h1>
      <p className="text-sm text-muted-foreground">
        Support tickets — implemented in Phase 2.
      </p>
    </div>
  )
}
