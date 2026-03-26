'use client'

import { Toaster } from 'sonner'

/**
 * Client-side providers wrapper.
 *
 * Keeps the root layout a Server Component by isolating all client
 * context providers here. Add new providers to this file as needed.
 *
 * Current providers:
 * - Sonner: toast notifications
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        richColors
        closeButton
        toastOptions={{
          duration: 4000,
          classNames: {
            toast: 'font-sans text-sm',
          },
        }}
      />
    </>
  )
}
