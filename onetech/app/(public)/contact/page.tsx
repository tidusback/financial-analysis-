import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <div className="section-padding">
      <div className="page-container max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
        <p className="mt-4 text-muted-foreground">
          Reach out to our support team for inquiries, partnerships, or technical assistance.
        </p>
        {/* Contact form added in Phase 1 content pass */}
      </div>
    </div>
  )
}
