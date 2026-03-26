'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, Menu, Bell, ChevronDown } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { ROLE_LABELS } from '@/lib/auth/roles'
import type { NavItem, Profile } from '@/lib/types/app.types'

interface AdminShellProps {
  children: React.ReactNode
  profile: Profile
  navItems: NavItem[]
  onSignOut: () => void
}

function AdminNavLink({ item, onClick }: { item: NavItem; onClick?: () => void }) {
  const pathname = usePathname()
  const isActive = item.exact
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(item.href + '/')

  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={cn(
        'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
        isActive
          ? 'bg-primary text-primary-foreground'
          : 'text-slate-300 hover:bg-primary/20 hover:text-white'
      )}
    >
      {item.icon && (
        <span className="text-base leading-none" aria-hidden>
          {item.icon}
        </span>
      )}
      {item.label}
    </Link>
  )
}

function getInitials(profile: Profile): string {
  if (profile.display_name) return profile.display_name.slice(0, 2).toUpperCase()
  if (profile.full_name) {
    const parts = profile.full_name.split(' ')
    return parts.length > 1
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase()
  }
  return 'A'
}

/**
 * Admin panel shell — darker sidebar, full-width layout.
 * Distinct from DashboardShell to visually separate staff from customers.
 */
export function AdminShell({
  children,
  profile,
  navItems,
  onSignOut,
}: AdminShellProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false)
  const initials = getInitials(profile)
  const displayName = profile.display_name ?? profile.full_name ?? 'Admin'
  const roleLabel = ROLE_LABELS[profile.role]

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[hsl(221,68%,16%)] text-white">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2 px-4">
        <div className="flex h-7 w-7 items-center justify-center rounded bg-white">
          <span className="text-[10px] font-bold text-primary">TRX</span>
        </div>
        <div>
          <span className="block font-bold text-sm tracking-tight">ONETECH</span>
          <span className="block text-[10px] text-slate-400 uppercase tracking-wider">
            Admin Panel
          </span>
        </div>
      </div>

      <Separator className="bg-white/10" />

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-1">
          {navItems.map((item) => (
            <AdminNavLink
              key={item.href}
              item={item}
              onClick={() => setSidebarOpen(false)}
            />
          ))}
        </div>
      </nav>

      <Separator className="bg-white/10" />

      {/* User section */}
      <div className="p-3">
        <div className="flex items-center gap-3 rounded-md p-2">
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarImage src={profile.avatar_url ?? undefined} alt={displayName} />
            <AvatarFallback className="bg-white/20 text-white text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium leading-none text-white">
              {displayName}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">{roleLabel}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="mt-1 w-full justify-start gap-2 text-slate-400 hover:text-white hover:bg-white/10"
          onClick={onSignOut}
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden bg-muted/30">
      {/* Desktop sidebar */}
      <aside className="hidden w-[var(--sidebar-width)] shrink-0 lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
            aria-hidden
          />
          <aside className="absolute left-0 top-0 h-full w-[var(--sidebar-width)]">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-white px-4">
          <button
            className="inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground hover:bg-muted lg:hidden"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden lg:block">
            <Badge variant="outline" className="text-xs">
              {roleLabel}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-1.5 pl-2 border-l border-border">
              <Avatar className="h-7 w-7">
                <AvatarImage src={profile.avatar_url ?? undefined} alt={displayName} />
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:block">{displayName}</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="page-container py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
