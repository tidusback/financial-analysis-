import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="page-container max-w-3xl">
        <h1 className="text-3xl font-bold tracking-tight">About Trivelox</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Trivelox Trading Inc. provides industrial equipment and after-sales support
          for gasoline stations, fleet operators, and commercial businesses.
        </p>
        {/* Content added in Phase 1 content pass */}
      </div>
    </div>
  )
}
