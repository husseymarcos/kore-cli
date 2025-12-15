# [AGENTS.MD](http://agents.md/) - Project Kore Context

## 1. Project Overview

**Kore** is a developer-first, CLI-based project management tool designed to live natively within a codebase. It replaces external SaaS project management tools (Jira, Trello) with a TUI (Terminal User Interface) workflow that integrates tightly with Git.

**Core Value Proposition:**

- **Zero Context Switching:** Manage tasks where the code lives.
- **Zero Config:** Project identity is derived automatically from the `.git` directory.
- **Git Automation:** Tickets drive branches; branches drive Pull Requests.

---

## 2. Architectural Principles

### 2.1. The "No-Config" Rule

Kore must not require a `kore.json` or `config.yaml` to initialize.

- **Identity Resolution:** The tool parses `.git/config` to determine the project name, remote origin, and hosting provider (GitHub/GitLab).
- **Fallbacks:** If no `.git` directory is found, prompts to initialize git.

### 2.2. Data Persistence (The "Hidden State")

The project state is stored in **Markdown files with YAML Frontmatter**.

- **Storage Strategy:** **Orphan Branch (`kore-data`)**.
    - The tool transparently manages a `kore-data` branch that has no common history with `main`.
    - Users do NOT see a `.kore` folder in their working directory.
    - The CLI performs a "git worktree" or temporary fetch operation to read/write ticket data without polluting the file system.
- **File Format:** Each ticket is a separate `.md` file (e.g., `tickets/T-42.md`).
    - *Frontmatter:* Stores metadata (ID, status, assignee, tags).
    - *Body:* Stores the description.

### 2.3. The Git-Kore Loop

Kore is a wrapper around Git workflows.

- **Ticket ID:** The atomic unit of work (e.g., `KORE-42`).
- **Branching:** Moving a ticket to "In Progress" triggers: `git checkout -b feat/kore-42-{slug}`.
- **Pull Requests:** `kore pr` pushes the branch and uses the GitHub/GitLab CLI (or API) to open a PR, populating the description from the ticket's Markdown content.

---

## 3. Command Specification

| Command | Arguments | Behavior |
| --- | --- | --- |
| `kore` | `[none]` | Launches the interactive **Ink** TUI (Kanban board). |
| `kore new` | `-t "Title"` | Quick-creates a ticket. Opens `$EDITOR` for details if needed. |
| `kore start` | `<id>` | Moves ticket to "In Progress" and switches branches. |
| `kore pr` | `[none]` | Pushes current branch and opens PR creation. |

---

## 4. Technical Stack & Standards

### 4.1. Core Stack

- **Runtime:** **Bun** (Target: Single binary via `bun build --compile`).
- **Language:** **TypeScript**.
- **TUI Framework:** **Ink** (React-based renderer for CLI).
- **Git Engine:** `simple-git` (TypeScript wrapper).

### 4.2. Libraries & Tools

- **State Management:** **Zustand** (Global store for Kanban board state).
- **Validation:** **Zod** (Schema validation for Frontmatter metadata).
- **Parsing:** `gray-matter` (Markdown/YAML parsing).
- **UI Components:** `ink-big-text`, `ink-spinner`, `ink-select-input`.

### 4.3. Development Constraints for Agents

1. **Component Design:** Use React Functional Components with Hooks (`useState`, `useEffect`, `useInput`).
2. **Performance:** Avoid excessive re-renders in the terminal. Use `React.memo` for list items (tickets).
3. **Editor Integration:** To edit text, pause the Ink instance, spawn the child process (`$EDITOR`), wait for exit, then resume Ink.
4. **Error Handling:** If the `kore-data` branch does not exist, silently create it on the first run.