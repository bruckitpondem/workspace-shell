# @lifemodel/workspace-shell

A **composable workspace skeleton** for React apps: full-height layout, optional top chrome, **main + resizable summary column**, and a **staggered tile grid** that reacts when the summary opens or closes.

Think **structure only** — like shadcn: you own the data, routes, and card bodies. This package does **not** include acquisition logic, presets, or Next.js routing.

**Canonical source repo:** [github.com/bruckitpondem/workspace-shell](https://github.com/bruckitpondem/workspace-shell) — push this package there for a central copy; other apps can depend on Git or npm.

## Install (monorepo / npm)

```bash
pnpm add @lifemodel/workspace-shell
```

Peer dependencies: `react`, `react-dom`, `lucide-react` (for section nav chevrons; swap for your own nav if you prefer).

## Tailwind

The shell uses **utility-class strings** (`flex`, `h-screen`, `px-[22px]`, etc.). With **Tailwind v4**, add an `@source` line in your global CSS (this repo does):

```css
@import "tailwindcss";
@source "../../packages/workspace-shell/src/**/*.{ts,tsx}";
```

For Tailwind v3, add the package path to `content` in `tailwind.config`.

## Usage

```tsx
import {
  WorkspaceShellProvider,
  WorkspaceShellRoot,
  WorkspaceShellHeader,
  WorkspaceShellBody,
  WorkspaceShellMain,
  WorkspaceShellSummary,
  WorkspaceShellSplitter,
  WorkspaceShellSectionNav,
  WorkspaceShellToolbar,
  WorkspaceShellIconButton,
  ShellTileGrid,
  useWorkspaceShell,
} from "@lifemodel/workspace-shell"
import { Plus } from "lucide-react"

type Row = { id: string; title: string }

export function Demo() {
  const items: Row[] = [
    { id: "1", title: "Alpha" },
    { id: "2", title: "Beta" },
  ]

  return (
    <WorkspaceShellProvider storageKeyPrefix="my-app-preview">
      <WorkspaceShellRoot>
        <WorkspaceShellHeader>
          <div className="text-[18px] font-medium">My App / Section</div>
          <WorkspaceShellSectionNav
            previous={{ label: "Back", href: "#" }}
            next={{ label: "Forward", href: "#" }}
          />
          <WorkspaceShellToolbar>
            <WorkspaceShellIconButton title="Add">
              <Plus className="h-3.5 w-3.5" />
            </WorkspaceShellIconButton>
          </WorkspaceShellToolbar>
        </WorkspaceShellHeader>

        <WorkspaceShellBody>
          <WorkspaceShellMain>
            <ShellTileGrid
              items={items}
              isLoaded
              renderItem={(row) => (
                <div className="rounded border border-black/10 p-4 text-[12px]">{row.title}</div>
              )}
            />
          </WorkspaceShellMain>

          <ShellSummaryRail />
        </WorkspaceShellBody>
      </WorkspaceShellRoot>
    </WorkspaceShellProvider>
  )
}

function ShellSummaryRail() {
  const { summaryCollapsed, toggleSummary } = useWorkspaceShell()
  return (
    <>
      {!summaryCollapsed && <WorkspaceShellSplitter />}
      <WorkspaceShellSummary>
        <div className="border-b border-black/10 px-[22px] py-3">
          <button type="button" className="text-[12px]" onClick={toggleSummary}>
            Toggle summary
          </button>
        </div>
        <div className="p-[22px] text-[12px] text-neutral-600">Charts / KPIs go here.</div>
      </WorkspaceShellSummary>
    </>
  )
}
```

## Publishing to GitHub ([bruckitpondem/workspace-shell](https://github.com/bruckitpondem/workspace-shell))

From **this monorepo**, the package lives at `packages/workspace-shell/`. To fill the empty remote **without nesting a `.git` inside the monorepo**, clone the empty repo elsewhere and copy files in:

```bash
git clone https://github.com/bruckitpondem/workspace-shell.git /tmp/workspace-shell && cd /tmp/workspace-shell
# copy everything from lifemodel-frontend/packages/workspace-shell/ into this folder (except any stray .git)
cp -R /path/to/lifemodel-frontend/packages/workspace-shell/. .
git add .
git commit -m "Initial workspace-shell package"
git push -u origin main
```

If GitHub created an initial commit (README/license), run `git pull origin main --rebase` before your first push, or resolve as GitHub suggests.

**Other projects** (after the repo has code on `main`):

```bash
pnpm add github:bruckitpondem/workspace-shell
```

Pin a tag when you want stability: `github:bruckitpondem/workspace-shell#v0.1.0` (create the tag in GitHub after releases).

**Optional:** rename `"name"` in `package.json` to your npm scope (e.g. `@bruckitpondem/workspace-shell`) and publish with `pnpm publish --access public` for `pnpm add` without Git.

## API overview

| Export | Role |
|--------|------|
| `WorkspaceShellProvider` | Summary width + collapse state (optional `localStorage` via `storageKeyPrefix`) |
| `WorkspaceShellRoot` | `h-screen` column |
| `WorkspaceShellHeader` | Top row slot |
| `WorkspaceShellBody` | Main + summary row |
| `WorkspaceShellMain` | Scrollable primary area |
| `WorkspaceShellSummary` | Right column; width from context |
| `WorkspaceShellSplitter` | Drag to resize summary |
| `WorkspaceShellSectionNav` | Generic `<a>` prev/next |
| `WorkspaceShellToolbar` / `WorkspaceShellIconButton` | Icon row helpers |
| `ShellTileGrid` | List + stagger; items need `{ id: string }` |
| `useWorkspaceShell` | Collapse + width controls |

## Licence

MIT
