"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "../lib/cn"

export interface ShellNavLink {
  label: string
  href: string
}

export interface WorkspaceShellSectionNavProps {
  /** Previous section (left). Omit to hide link. */
  previous?: ShellNavLink | null
  /** Next section (right). Omit to hide link. */
  next?: ShellNavLink | null
  className?: string
}

/**
 * Generic prev / next section links. Uses plain `<a>` so it works with any router
 * (wrap with your framework’s `Link` via composition in your app if needed).
 */
export function WorkspaceShellSectionNav({ previous, next, className }: WorkspaceShellSectionNavProps) {
  return (
    <div className={cn("flex items-center gap-2 text-[12px] text-black", className)}>
      {previous ? (
        <>
          <a href={previous.href} className="flex items-center gap-1 text-black hover:opacity-70">
            <ChevronLeft className="h-3.5 w-3.5 text-black" strokeWidth={1.75} />
            <span>{previous.label}</span>
          </a>
          <span className="text-black">•</span>
        </>
      ) : (
        <span className="text-black">•</span>
      )}
      {next ? (
        <a href={next.href} className="flex items-center gap-1 text-black hover:opacity-70">
          <span>{next.label}</span>
          <ChevronRight className="h-3.5 w-3.5 text-black" strokeWidth={1.75} />
        </a>
      ) : null}
    </div>
  )
}

export interface WorkspaceShellToolbarProps {
  children: React.ReactNode
  className?: string
}

/** Horizontal row for icon buttons — pass buttons as children. */
export function WorkspaceShellToolbar({ children, className }: WorkspaceShellToolbarProps) {
  return <div className={cn("flex items-center gap-1.25", className)}>{children}</div>
}

export interface WorkspaceShellIconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  title?: string
}

const iconBtn =
  "p-1.25 rounded hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-30"

/** Small square icon button matching the default workspace look. */
export function WorkspaceShellIconButton({ className, children, ...props }: WorkspaceShellIconButtonProps) {
  return (
    <button type="button" className={cn(iconBtn, className)} {...props}>
      {children}
    </button>
  )
}
