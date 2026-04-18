"use client"

import * as React from "react"
import {
  useWorkspaceShell,
  SUMMARY_MAX_WIDTH,
  SUMMARY_MIN_WIDTH,
} from "../context/workspace-shell-context"
import { cn } from "../lib/cn"

export interface WorkspaceShellSplitterProps {
  className?: string
}

/**
 * Draggable vertical splitter. Updates summary width via WorkspaceShell context.
 */
export function WorkspaceShellSplitter({ className }: WorkspaceShellSplitterProps) {
  const { setSummaryWidth } = useWorkspaceShell()
  const [dragging, setDragging] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!dragging) return

    const onMove = (e: MouseEvent) => {
      if (!ref.current) return
      const container = ref.current.parentElement
      if (!container) return
      const rect = container.getBoundingClientRect()
      const newWidth = rect.right - e.clientX
      setSummaryWidth(Math.max(SUMMARY_MIN_WIDTH, Math.min(SUMMARY_MAX_WIDTH, newWidth)))
    }

    const onUp = () => setDragging(false)

    document.addEventListener("mousemove", onMove)
    document.addEventListener("mouseup", onUp)
    return () => {
      document.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseup", onUp)
    }
  }, [dragging, setSummaryWidth])

  return (
    <div
      ref={ref}
      role="separator"
      aria-orientation="vertical"
      className={cn("relative flex-shrink-0 w-[0.5px] cursor-col-resize select-none", className)}
      onMouseDown={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
    >
      <div
        className={cn(
          "absolute top-11 bottom-3.5 left-0 w-[0.5px] bg-black/10 transition-colors hover:bg-black/20",
          dragging && "bg-black/30"
        )}
      />
      <div className="absolute inset-y-0 -left-2 -right-2" aria-hidden />
    </div>
  )
}
