import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Rewards' }

export default function RewardsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Rewards</h1>
      <p className="text-sm text-muted-foreground">
        Points and rewards — implemented in Phase 5.
      </p>
    </div>
  )
}
