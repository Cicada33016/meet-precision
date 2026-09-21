<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Operating Guidelines & Context Policy

Before modifying code, identify the smallest relevant file set.
Do not traverse unrelated directories.
Use semantic/search/dependency information before opening source files.
Do not reread unchanged files.
Ignore node_modules, .git, build output, generated files, lockfiles, and unrelated assets unless directly relevant.
For UI bugs, inspect the affected route/component/hook/style first.
After changes, validate only the affected dependency path plus runtime behavior.

### Bounded Workflow Rules:
1. **Search First**: Use `agentmap` (`--any`, `--find`, `--relates`, `--routes`), ripgrep/grep, or targeted symbol lookup rather than exploratory browsing.
2. **Map Dependencies First**: Identify call sites, imports, and downstream consumers before modifying components or styles.
3. **Bounded Context**: Open only directly affected source files. Never read entire directory trees or unrelated routes into context.
4. **Runtime Evidence**: Prioritize runtime browser inspection (console errors, DOM state, layout measurements, network activity) over speculative code analysis.
5. **Preserve Integrity**: Do not touch unreferenced files, avoid unrequested refactoring, and maintain established design tokens and component contracts.
