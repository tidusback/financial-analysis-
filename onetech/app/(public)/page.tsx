import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ROUTES } from '@/lib/constants/routes'

export const metadata: Metadata = {
  title: 'ONETECH — After-Sales Support Platform',
  description:
    'Register your equipment, get guided support, and connect with certified technicians. Trivelox Trading Inc. after-sales platform.',
}

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="section-padding border-b border-border bg-gradient-to-b from-muted/40 to-background">
        <div className="page-container">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <div className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
              Trivelox Trading Inc. &mdash; Official After-Sales Platform
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Support that keeps your{' '}
              <span className="text-primary">equipment running</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Register your machines, diagnose issues step by step, and get connected to
              certified Trivelox technicians — all in one place.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button size="xl" asChild>
                <Link href={ROUTES.register}>Register your equipment</Link>
              </Button>
              <Button size="xl" variant="outline" asChild>
                <Link href={ROUTES.services}>See how it works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature overview */}
      <section className="section-padding">
        <div className="page-container">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold tracking-tight">
              Everything you need after the sale
            </h2>
            <p className="mt-2 text-muted-foreground">
              Built for gasoline station operators, fleet managers, and industrial businesses.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-border bg-card p-6 space-y-2"
              >
                <div className="text-2xl" aria-hidden>{feature.icon}</div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding border-t border-border bg-primary text-primary-foreground">
        <div className="page-container text-center space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto">
            Create your account and register your first machine in under 3 minutes.
          </p>
          <Button size="xl" variant="secondary" asChild>
            <Link href={ROUTES.register}>Create free account</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

const FEATURES = [
  {
    icon: '🖥️',
    title: 'Equipment Registration',
    description:
      'Register all your machines with serial numbers, photos, and purchase records for a complete service history.',
  },
  {
    icon: '🔍',
    title: 'Guided Diagnosis',
    description:
      'Step-by-step troubleshooting designed for non-technical users. One question at a time, no guesswork.',
  },
  {
    icon: '🎫',
    title: 'Support Tickets',
    description:
      'Submit support cases with photos and videos. Track status in real time from open to resolved.',
  },
  {
    icon: '🔧',
    title: 'Certified Technicians',
    description:
      'Get matched with verified Trivelox technicians in your area for on-site service.',
  },
  {
    icon: '🛒',
    title: 'Spare Parts Catalog',
    description:
      'Browse and request genuine spare parts compatible with your registered equipment.',
  },
  {
    icon: '⭐',
    title: 'Partner Program',
    description:
      'Earn points, reach certified partner status, and unlock priority support and exclusive benefits.',
  },
]
