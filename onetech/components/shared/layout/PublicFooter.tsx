import Link from 'next/link'
import { Separator } from '@/components/ui/separator'
import { ROUTES } from '@/lib/constants/routes'

const FOOTER_LINKS = {
  Company: [
    { label: 'About', href: ROUTES.about },
    { label: 'Services', href: ROUTES.services },
    { label: 'Products', href: ROUTES.products },
    { label: 'Contact', href: ROUTES.contact },
  ],
  Support: [
    { label: 'Partner Program', href: ROUTES.partners },
    { label: 'Become a Technician', href: ROUTES.technicianApply },
    { label: 'Customer Portal', href: ROUTES.login },
  ],
}

export function PublicFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="page-container py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-2 text-primary">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary">
                <span className="text-xs font-bold text-primary-foreground">TRX</span>
              </div>
              <span className="font-bold tracking-tight">ONETECH</span>
            </div>
            <p className="max-w-xs text-sm text-muted-foreground leading-relaxed">
              Trivelox Trading Inc. — professional after-sales support for industrial equipment.
              Equipment registration, guided diagnosis, and expert technician network.
            </p>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category} className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-foreground">
                {category}
              </p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            &copy; {year} Trivelox Trading Inc. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            ONETECH Platform &mdash; Powered by Trivelox
          </p>
        </div>
      </div>
    </footer>
  )
}
