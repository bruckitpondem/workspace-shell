"use client"

import * as React from "react"
import { SHELL_ANIMATION } from "../lib/constants"

export interface WorkspaceShellContextValue {
  summaryCollapsed: boolean
  toggleSummary: () => void
  setSummaryCollapsed: (collapsed: boolean) => void
  summaryTransitioning: boolean
  summaryWidth: number
  setSummaryWidth: (width: number) => void
}

const defaultValue: WorkspaceShellContextValue = {
  summaryCollapsed: false,
  toggleSummary: () => {},
  setSummaryCollapsed: () => {},
  summaryTransitioning: false,
  summaryWidth: 365,
  setSummaryWidth: () => {},
}

export const WorkspaceShellContext = React.createContext<WorkspaceShellContextValue>(defaultValue)

export function useWorkspaceShell(): WorkspaceShellContextValue {
  return React.useContext(WorkspaceShellContext)
}

const WIDTH_KEY_SUFFIX = "ws-summary-width"
const COLLAPSED_KEY_SUFFIX = "ws-summary-collapsed"

const DEFAULT_WIDTH = 365
const MIN_WIDTH = 280
const MAX_WIDTH = 520

export interface WorkspaceShellProviderProps {
  children: React.ReactNode
  /** Prefix for localStorage keys (e.g. project id). Omit to skip persistence. */
  storageKeyPrefix?: string
  /** Initial / default summary width in px */
  defaultSummaryWidth?: number
}

export function WorkspaceShellProvider({
  children,
  storageKeyPrefix,
  defaultSummaryWidth = DEFAULT_WIDTH,
}: WorkspaceShellProviderProps) {
  const widthKey = storageKeyPrefix ? `${storageKeyPrefix}:${WIDTH_KEY_SUFFIX}` : null
  const collapsedKey = storageKeyPrefix ? `${storageKeyPrefix}:${COLLAPSED_KEY_SUFFIX}` : null

  const [summaryWidth, setSummaryWidthState] = React.useState(defaultSummaryWidth)
  const [summaryCollapsed, setSummaryCollapsedState] = React.useState(false)
  const [summaryTransitioning, setSummaryTransitioning] = React.useState(false)

  // useLayoutEffect: apply persisted width/collapse before paint to avoid summary column flash on refresh
  React.useLayoutEffect(() => {
    if (typeof window === "undefined") return
    try {
      if (widthKey) {
        const w = localStorage.getItem(widthKey)
        if (w) {
          const n = parseInt(w, 10)
          if (!Number.isNaN(n) && n >= MIN_WIDTH && n <= MAX_WIDTH) {
            setSummaryWidthState(n)
          }
        }
      }
      if (collapsedKey) {
        if (localStorage.getItem(collapsedKey) === "true") {
          setSummaryCollapsedState(true)
        }
      }
    } catch {
      /* ignore */
    }
  }, [widthKey, collapsedKey])

  const persistWidth = React.useCallback(
    (w: number) => {
      if (!widthKey || typeof window === "undefined") return
      try {
        localStorage.setItem(widthKey, String(w))
      } catch {
        /* ignore */
      }
    },
    [widthKey]
  )

  const persistCollapsed = React.useCallback(
    (c: boolean) => {
      if (!collapsedKey || typeof window === "undefined") return
      try {
        localStorage.setItem(collapsedKey, String(c))
      } catch {
        /* ignore */
      }
    },
    [collapsedKey]
  )

  const setSummaryWidth = React.useCallback(
    (w: number) => {
      const clamped = Math.max(MIN_WIDTH, Math.min(MAX_WIDTH, w))
      setSummaryWidthState(clamped)
      persistWidth(clamped)
    },
    [persistWidth]
  )

  const endTransitionSoon = React.useCallback(() => {
    setSummaryTransitioning(true)
    if (typeof window === "undefined") return
    window.setTimeout(() => {
      setSummaryTransitioning(false)
    }, SHELL_ANIMATION.SUMMARY_TRANSITION_MS)
  }, [])

  const toggleSummary = React.useCallback(() => {
    endTransitionSoon()
    setSummaryCollapsedState((prev) => {
      const next = !prev
      persistCollapsed(next)
      return next
    })
  }, [endTransitionSoon, persistCollapsed])

  const setSummaryCollapsed = React.useCallback(
    (collapsed: boolean) => {
      setSummaryCollapsedState((prev) => {
        if (prev === collapsed) return prev
        endTransitionSoon()
        persistCollapsed(collapsed)
        return collapsed
      })
    },
    [endTransitionSoon, persistCollapsed]
  )

  const value = React.useMemo<WorkspaceShellContextValue>(
    () => ({
      summaryCollapsed,
      toggleSummary,
      setSummaryCollapsed,
      summaryTransitioning,
      summaryWidth,
      setSummaryWidth,
    }),
    [
      summaryCollapsed,
      toggleSummary,
      setSummaryCollapsed,
      summaryTransitioning,
      summaryWidth,
      setSummaryWidth,
    ]
  )

  return <WorkspaceShellContext.Provider value={value}>{children}</WorkspaceShellContext.Provider>
}

export { MIN_WIDTH as SUMMARY_MIN_WIDTH, MAX_WIDTH as SUMMARY_MAX_WIDTH, DEFAULT_WIDTH as DEFAULT_SUMMARY_WIDTH }
