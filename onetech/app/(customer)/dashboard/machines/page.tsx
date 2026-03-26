import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'My Equipment' }

export default function MachinesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">My Equipment</h1>
      <p className="text-sm text-muted-foreground">
        Equipment registration — implemented in Phase 2.
      </p>
    </div>
  )
}
