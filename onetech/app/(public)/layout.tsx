import { PublicNav } from '@/components/shared/layout/PublicNav'
import { PublicFooter } from '@/components/shared/layout/PublicFooter'

/**
 * Public site layout.
 * Wraps all public marketing pages with navigation and footer.
 * No auth required.
 */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNav />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  )
}
