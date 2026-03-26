import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Orders' }

export default function OrdersPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Orders</h1>
      <p className="text-sm text-muted-foreground">
        Order history — implemented in Phase 3.
      </p>
    </div>
  )
}
