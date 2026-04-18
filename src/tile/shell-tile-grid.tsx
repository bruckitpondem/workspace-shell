"use client"

import * as React from "react"
import { useWorkspaceShell } from "../context/workspace-shell-context"
import { SHELL_ANIMATION } from "../lib/constants"
import { cn } from "../lib/cn"

export type ShellTileIdentity = { id: string }

export interface ShellTileGridProps<T extends ShellTileIdentity> {
  items: T[]
  renderItem: (item: T, index: number) => React.ReactNode
  isRefreshing?: boolean
  refreshKey?: number
  isLoaded?: boolean
  emptyMessage?: string
  className?: string
}

/**
 * Staggered reveal grid for tile cards. Reacts to summary panel open/close via context.
 */
export function ShellTileGrid<T extends ShellTileIdentity>({
  items,
  renderItem,
  isRefreshing = false,
  refreshKey = 0,
  isLoaded = true,
  emptyMessage = "No items yet.",
  className,
}: ShellTileGridProps<T>) {
  const { summaryTransitioning } = useWorkspaceShell()
  const [isSummaryRevealing, setIsSummaryRevealing] = React.useState(false)
  const needsRevealRef = React.useRef(false)
  const wasRefreshingRef = React.useRef(false)

  React.useLayoutEffect(() => {
    if (summaryTransitioning) {
      setIsSummaryRevealing(false)
      needsRevealRef.current = true
    }
  }, [summaryTransitioning])

  React.useEffect(() => {
    if (summaryTransitioning) {
      setIsSummaryRevealing(false)
    } else if (needsRevealRef.current) {
      const rafId = requestAnimationFrame(() => {
        setIsSummaryRevealing(true)
        window.setTimeout(() => {
          needsRevealRef.current = false
          setIsSummaryRevealing(false)
        }, items.length * SHELL_ANIMATION.TILE_STAGGER + SHELL_ANIMATION.TILE_STAGGER_COMPLETE)
      })
      return () => cancelAnimationFrame(rafId)
    }
  }, [summaryTransitioning, items.length])

  React.useEffect(() => {
    if (isRefreshing) {
      wasRefreshingRef.current = true
    } else if (wasRefreshingRef.current) {
      const timer = window.setTimeout(() => {
        wasRefreshingRef.current = false
      }, items.length * SHELL_ANIMATION.TILE_STAGGER + SHELL_ANIMATION.TILE_STAGGER_COMPLETE)
      return () => clearTimeout(timer)
    }
  }, [isRefreshing, items.length])

  const shouldShow =
    !isRefreshing &&
    (summaryTransitioning ? false : needsRevealRef.current ? isSummaryRevealing : true)

  return (
    <div className={cn("tile-grid-container", className)} key={refreshKey}>
      {items.map((item, index) => (
        <div
          key={item.id}
          className={shouldShow ? "transition-opacity duration-150" : ""}
          style={{
            opacity: shouldShow ? 1 : 0,
            transitionDelay:
              shouldShow && (isSummaryRevealing || wasRefreshingRef.current)
                ? `${index * SHELL_ANIMATION.TILE_STAGGER}ms`
                : "0ms",
          }}
        >
          {renderItem(item, index)}
        </div>
      ))}
      {items.length === 0 && isLoaded && (
        <div className="col-span-full rounded-md border border-dashed border-black/10 px-6 py-12 text-center text-[12px] text-neutral-500">
          {emptyMessage}
        </div>
      )}
    </div>
  )
}
