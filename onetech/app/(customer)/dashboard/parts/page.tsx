import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Spare Parts' }

export default function PartsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Spare Parts</h1>
      <p className="text-sm text-muted-foreground">
        Parts catalog — implemented in Phase 3.
      </p>
    </div>
  )
}
