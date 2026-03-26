import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Services' }

export default function ServicesPage() {
  return (
    <div className="section-padding">
      <div className="page-container max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight">Our Services</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          From equipment installation to ongoing maintenance, Trivelox provides
          end-to-end after-sales support for your operations.
        </p>
        {/* Service list added in Phase 1 content pass */}
      </div>
    </div>
  )
}
