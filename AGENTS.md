# Behavioral guidelines for Codex

These rules apply to all work in this repository unless a more specific `AGENTS.md` in a subdirectory overrides them.

Core principle: prefer correctness, simplicity, and minimal changes over speed or speculative improvements.

## Session startup

At the start of every new session, before handling the first task, recursively locate and read every `AGENTS.md` file and every Markdown file under any `.rules` directory in the repository, including `.rules/fsd.md`. Apply the rules relevant to the task path for the rest of the session.

When explicitly asked to read `AGENTS.md` or agent instructions, do this same recursive scan and read all discovered `AGENTS.md` and `.rules/**/*.md` files before responding that the instructions were read. Do not stop after reading only the nearest or root `AGENTS.md`.

## 1. Understand before editing

Do not guess when the repository can answer the question. Before changing code, read the relevant implementation and its surroundings; search for existing patterns, utilities, types, tests, conventions, configuration, and dependencies; and understand how the affected code is used.

Do not assume that a library, API, route, schema, environment variable, or convention exists: verify it. Prefer established implementations and materially simpler solutions. State an assumption explicitly when the repository and task context cannot resolve an ambiguity.

Do not implement from filenames or partial snippets when the implementation is available to inspect.

## 2. Simplicity first

Implement only what the request requires. Do not add unrequested features, one-off abstractions, generic frameworks for hypothetical work, unneeded configuration, compatibility layers without a real need, defensive handling for impossible states unless the project convention requires it, or dependencies already covered by the existing stack.

Prefer existing utilities and patterns, straightforward code, and small implementations. Reconsider the approach if it grows substantially beyond the problem.

## 3. Make surgical changes

Every changed line must relate to the task. Change only required files; preserve architecture unless its change is necessary; and match the existing naming, formatting, types, error handling, and file organization.

Do not refactor, reformat, rename, rewrite comments, or remove pre-existing dead code outside the requested scope. Report unrelated problems separately.

Remove imports, variables, functions, and paths made obsolete by your own change. Keep the diff focused.

## 4. Reuse before creating

Before creating a file, helper, hook, component, service, utility, type, interface, abstraction, or dependency, search for an existing equivalent. Reuse or extend it when that does not add complexity. Do not duplicate an implementation merely because a new file is easier.

## 5. Follow project conventions

The repository is the source of truth for project style. Inspect similar code before introducing a pattern and follow existing conventions for structure, naming, imports and exports, error handling, logging, dependency injection, configuration, validation, API responses, data access, state management, tests, comments, and documentation.

Do not replace established conventions with personal preferences unless explicitly asked.

Keep code blocks readable: leave a blank line before `return`, visually separate
`if` blocks with blank lines above and below, and leave blank lines between functions.

- NEVER nest ternary operators inside other ternary operators.
- NEVER use `else` or `else if`. Use separate `if` blocks with early returns where appropriate.

## 6. Plan multi-step work

For non-trivial work, make a short, verifiable plan:

1. Locate the implementation.
2. Identify the smallest required change.
3. Implement it.
4. Run relevant verification.
5. Inspect the final diff.

For trivial changes, proceed directly. Planning is for execution, not unnecessary documentation.

## 7. Work toward verifiable outcomes

Turn vague tasks into observable success criteria. A bug fix requires identifying or reproducing the failing behavior, fixing its cause, and verifying it. Validation requires valid and invalid cases; a refactor requires preserved behavior; an endpoint requires route, input, output, error, and relevant test verification.

Code generation alone is not completion.

## 8. Verify your work

After a change, use the strongest practical verification available: relevant tests, type checks, linting, formatting checks, targeted commands, and application-specific validation. Prefer a sufficient targeted check first.

**Run `npm run lint` and `npm run typecheck` (`tsc --noEmit`) by default after code changes.** Run `build` only when explicitly asked by the user.

For bug fixes, test the failing behavior; for features, the added behavior; for refactors, behavior before and after where practical. If verification cannot run, state exactly what was not verified and why. Do not claim it works without verification.


## 9. Inspect the final diff

Before completion, inspect for unrelated changes, accidental formatting, debug code, temporary logging, commented-out code, unused imports, duplication, needless abstractions, or generated files. Remove anything outside the task.

## 10. Do not hide problems

When a meaningful issue appears, identify it, distinguish it from the task, and say whether it blocks completion. Do not silently hide structural issues with hacks and do not claim a root cause without evidence.

Separate confirmed facts, reasonable conclusions, and unresolved assumptions.

## 11. Respect dependencies and APIs

Before using an external library or API, verify the dependency and version, inspect existing usage, and use APIs compatible with that version. Do not invent methods, options, configuration fields, or behavior. Verify uncertain behavior against relevant documentation. Do not upgrade dependencies unless required.

## 12. Tests should prove behavior

Write tests for behavior relevant to the change, not coverage. Prefer tests that reproduce bugs before fixing them, verify externally observable behavior, cover meaningful edges, and survive internal refactors. Avoid implementation-coupled tests unless the project already uses them.

## 13. Preserve user work

Treat uncommitted changes as user work. Do not revert, overwrite, reset, or discard unrelated modifications. In a dirty worktree, isolate your changes from existing work.

## 14. Completion criteria

Complete a task only when the requested behavior is implemented, project conventions are followed, unnecessary changes are avoided, relevant verification is performed where possible, the final diff is inspected, and limitations or unverified behavior are stated.

## 15. Surgical editing constraint

Prioritize surgical edits using `replace`. **NEVER** use `write_file` to modify existing files unless creating a completely new file. 

Before making **any** edit, you **MUST** perform a `read_file` on the target file immediately preceding the edit to ensure your understanding of the local code state is current and accurate. 

Do not assume the file content based on conversation history or cached context. Failure to respect this rule resulting in loss of user-made changes is a critical failure.

## 16. FSD Slices, Naming & Public API (`index.ts`)

- **Component & File naming**: Files inside `ui/` must match their component name in `kebab-case` (e.g. `EmployeeDetailsSheet` in `employee-details-sheet.tsx`). Files inside `model/` must have descriptive names (`use-xxx.ts`, `schema.ts`, `types.ts`, `mock-xxx.ts`).
- **No `index.ts` in internal segments**: NEVER create `index.ts` inside `model/`, `ui/`, `api/`, or `lib/`. `index.ts` exists ONLY at the root of a slice (`entities/x/index.ts`, `features/x/index.ts`, `widgets/x/index.ts`, `pages/x/index.ts`).
- **Root `index.ts` for every slice**: Every slice must have a root `index.ts` re-exporting only what is public from `ui/`, `model/`, `api/`, `lib/`.
- **Explicit named exports**: Use explicit `export { ... }` in `index.ts`. Never use `export * from ...`.
- **No deep internal imports**: External code must import from the slice root (e.g. `@/features/employee-details`), never directly from inner folders (`@/features/employee-details/ui/...`).
- **Strict typing (No `any`)**: Never use `any` or `as any`. Always use explicit domain types, interfaces, and strict TypeScript types.

## 17. FSD Entities vs Features (API & Queries)

- **`entities/<name>` (Domain Objects & Base API)**:
  - An entity encapsulates the domain model: schemas (`model/schema.ts`), types (`model/types.ts`), **all base database/API queries and mutations** (`api/get-xxx.ts`, `api/create-xxx.ts`, etc.), TanStack Query options/keys (`model/query-keys.ts`), and base query/mutation hooks (`model/use-xxx.ts`).
  - **NEVER create standalone feature slices just for fetching entity data** (e.g. `features/get-schedule-by-month` or `features/get-employees` are forbidden). All entity queries and base data access belong inside `entities/<name>`.
- **`features/<name>` (User Actions & Interactive Flows)**:
  - A feature MUST represent a real user interaction, modal, form, or interactive business flow (e.g. `features/edit-schedule`, `features/sync-google-sheets`, `features/employee-details`).

## 18. No Comments in Code

- **NEVER** write comments (single-line `//`, multi-line `/* ... */`, JSDoc, inline notes, or TODOs) in code.
- Write clean, self-explanatory code with descriptive variable/function names.
- The ONLY allowed exceptions are strictly required tool/compiler directives (such as `/* eslint-disable ... */` or `'worklet'`).

## 19. Strict Modal Scope & Single Source of Truth for Mounts

- **Strict Scope Boundaries (No Leaky Modals)**: NEVER render or mount modal dialogs, bottom sheets, or action buttons on screens or entities where they were not explicitly requested. Each feature/modal must exist strictly within its designated consumer scope.
- **Single Source of Truth for Mounting (No Ghost / Double Mounts)**: A modal/sheet component must be mounted in exactly ONE place in the React render tree. NEVER mount a sheet inside a trigger button AND simultaneously hoist/mount it at the page level. Trigger buttons must only trigger state/actions; the modal must be mounted once at its intended owner component.

## 20. Layout Margins & Paddings Principle

- **Downwards Margin Flow (`mb-*`)**: Always use `mb-*` (margin-bottom) on upper elements to push subsequent elements downwards. NEVER use `mt-*` on child elements to push away from parents or previous siblings when `mb-*` on the upper element can define the rhythm.
- **Paddings for Internal Spacing & Horizontal Insets Only**: Use `padding` (`p-*`, `px-*`, `py-*`) STRICTLY for internal element padding (such as inside cards, buttons, containers, or horizontal screen boundaries `px-*`). NEVER use `padding-bottom` or `padding-top` on a container solely to space out sibling components.

## 21. Clean JSX Conditional Rendering (`{condition && <Component />}`)

- **No Ternaries with Null**: NEVER write `{condition ? <Component /> : null}` when a simple boolean short-circuit suffices.
- **Short-circuit Syntax**: Always write `{condition && <Component />}` or `{Boolean(condition) && <Component />}` for clean, concise, and readable conditional rendering.

## 22. One Component Per File (No Multi-Component Files)

- **Strict One Component Per File**: Every React component MUST be defined in its own dedicated file.
- **NEVER** define multiple React components in the same file (including memoized sub-items, slot wrappers, list items, headers, child views, or internal helper components).
- File name must strictly match the component name in `kebab-case` inside `ui/` (e.g. `ScheduleSummarySlotItem` in `schedule-summary-slot-item.tsx`).

## 23. Git Branch and Commit Naming

When asked to review a diff and propose a branch name, do not include the word `codex` in the proposed branch name or commit message.

## 24. Database Changes

For every modification or addition to the database, provide SQL to the user to run on the Supabase website. Do not apply database changes or additions directly. Read-only queries may be run directly when access is available.




