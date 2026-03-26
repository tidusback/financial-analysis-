import { AlertCircle, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface ErrorMessageProps {
  title?: string
  message: string
  onRetry?: () => void
  className?: string
  variant?: 'inline' | 'block'
}

/**
 * Reusable error display component.
 *
 * variant="inline" — compact, for inside forms or small containers
 * variant="block"  — full-width card, for page-level errors
 */
export function ErrorMessage({
  title = 'Something went wrong',
  message,
  onRetry,
  className,
  variant = 'block',
}: ErrorMessageProps) {
  if (variant === 'inline') {
    return (
      <div
        role="alert"
        className={cn(
          'flex items-start gap-2 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive',
          className
        )}
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span>{message}</span>
      </div>
    )
  }

  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center rounded-lg border border-destructive/20 bg-destructive/5 px-6 py-10 text-center',
        className
      )}
    >
      <AlertCircle className="mb-3 h-8 w-8 text-destructive" aria-hidden />
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground max-w-sm">{message}</p>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          className="mt-4 gap-2"
          onClick={onRetry}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Try again
        </Button>
      )}
    </div>
  )
}
