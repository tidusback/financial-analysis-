import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Partner Status' }

export default function PartnerPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Partner Status</h1>
      <p className="text-sm text-muted-foreground">
        Partner program — implemented in Phase 5.
      </p>
    </div>
  )
}
