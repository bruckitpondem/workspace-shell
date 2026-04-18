/**
 * @lifemodel/workspace-shell
 *
 * Composable workspace UI: header row, section nav, toolbar, main + resizable summary, tile grid.
 * Bring your own data, routes, and card content — no domain logic inside.
 */

export {
  WorkspaceShellProvider,
  useWorkspaceShell,
  type WorkspaceShellContextValue,
  type WorkspaceShellProviderProps,
  SUMMARY_MIN_WIDTH,
  SUMMARY_MAX_WIDTH,
  DEFAULT_SUMMARY_WIDTH,
} from "./context/workspace-shell-context"

export {
  WorkspaceShellRoot,
  WorkspaceShellHeader,
  WorkspaceShellBody,
  WorkspaceShellMain,
  WorkspaceShellMainTitleRow,
  WorkspaceShellTileScrollRegion,
  WorkspaceShellSummary,
} from "./shell/workspace-shell-regions"

export { WorkspaceShellSplitter } from "./shell/workspace-shell-splitter"

export {
  WorkspaceShellSectionNav,
  WorkspaceShellToolbar,
  WorkspaceShellIconButton,
  type ShellNavLink,
  type WorkspaceShellSectionNavProps,
} from "./shell/workspace-shell-nav"

export { ShellTileGrid, type ShellTileIdentity, type ShellTileGridProps } from "./tile/shell-tile-grid"

export { cn } from "./lib/cn"
export { SHELL_ANIMATION } from "./lib/constants"
