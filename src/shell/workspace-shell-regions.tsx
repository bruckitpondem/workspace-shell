"use client"

import * as React from "react"
import { useWorkspaceShell } from "../context/workspace-shell-context"
import { cn } from "../lib/cn"
import { SHELL_ANIMATION } from "../lib/constants"

export interface WorkspaceShellRootProps {
  children: React.ReactNode
  className?: string
}

/** Full viewport height column — start here. */
export function WorkspaceShellRoot({ children, className }: WorkspaceShellRootProps) {
  return <div className={cn("flex h-screen flex-col overflow-hidden bg-white", className)}>{children}</div>
}

export interface WorkspaceShellHeaderProps {
  children: React.ReactNode
  className?: string
}

/** Top chrome: put title, {@link WorkspaceShellSectionNav}, and {@link WorkspaceShellToolbar} as children (e.g. one row with `flex w-full justify-between`). */
export function WorkspaceShellHeader({ children, className }: WorkspaceShellHeaderProps) {
  return (
    <header className={cn("shrink-0 bg-white", className)}>
      <div className="relative flex h-[50px] w-full shrink-0 items-center px-[22px]">
        <div className="absolute bottom-0 left-[22px] right-[22px] h-px bg-black/10" />
        <div className="flex w-full min-w-0 items-center justify-between gap-4">{children}</div>
      </div>
    </header>
  )
}

export interface WorkspaceShellBodyProps {
  children: React.ReactNode
  className?: string
}

/** Row: main (left) + optional splitter + summary (right). */
export function WorkspaceShellBody({ children, className }: WorkspaceShellBodyProps) {
  return <div className={cn("flex flex-1 min-h-0 overflow-hidden", className)}>{children}</div>
}

export interface WorkspaceShellMainProps {
  children: React.ReactNode
  className?: string
}

/** Primary workspace: tiles, tables, canvas. */
export function WorkspaceShellMain({ children, className }: WorkspaceShellMainProps) {
  return (
    <div className={cn("flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-white", className)}>{children}</div>
  )
}

export interface WorkspaceShellMainTitleRowProps {
  children: React.ReactNode
  className?: string
}

/**
 * Top row inside main (filters / title strip) — matches acquisition `h-11` + horizontal padding.
 */
export function WorkspaceShellMainTitleRow({ children, className }: WorkspaceShellMainTitleRowProps) {
  return (
    <div className={cn("flex h-11 shrink-0 items-center justify-between px-[22px]", className)}>{children}</div>
  )
}

export interface WorkspaceShellTileScrollRegionProps {
  children: React.ReactNode
  className?: string
}

/**
 * Scrollable tile region with the same top/bottom hairlines and padding as acquisition / area-schedule.
 */
export function WorkspaceShellTileScrollRegion({ children, className }: WorkspaceShellTileScrollRegionProps) {
  return (
    <div className={cn("relative flex min-h-0 flex-1 flex-col", className)}>
      <div className="absolute top-0 right-[22px] left-[22px] z-10 h-[0.5px] bg-[#000000]/10" />
      <div className="absolute bottom-3.5 right-[22px] left-[22px] z-10 h-[0.5px] bg-[#000000]/10" />
      <div className="tile-grid-wrapper scrollbar-hide mb-3.5 flex-1 overflow-y-auto px-[22px] pt-3.5">
        {children}
      </div>
    </div>
  )
}

export interface WorkspaceShellSummaryProps {
  children: React.ReactNode
  className?: string
}

/**
 * Right-hand analytics / summary column. Width and collapse come from context.
 * When collapsed, width is 0 (same as acquisition) — use the main-area chevron to expand.
 */
export function WorkspaceShellSummary({ children, className }: WorkspaceShellSummaryProps) {
  const { summaryCollapsed, summaryWidth } = useWorkspaceShell()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const w = summaryCollapsed ? 0 : summaryWidth

  return (
    <aside
      className={cn("shrink-0 overflow-hidden bg-white", className)}
      style={{
        width: `${w}px`,
        minWidth: `${w}px`,
        maxWidth: `${w}px`,
        transition: mounted
          ? `width ${SHELL_ANIMATION.SUMMARY_TRANSITION_MS}ms ease-out, min-width ${SHELL_ANIMATION.SUMMARY_TRANSITION_MS}ms ease-out, max-width ${SHELL_ANIMATION.SUMMARY_TRANSITION_MS}ms ease-out`
          : "none",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div className="sticky top-0 h-full w-full overflow-y-auto">{children}</div>
    </aside>
  )
}
