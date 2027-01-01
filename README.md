# .github — shared workflows & defaults

Special repository: reusable GitHub Actions workflows, workflow templates, and default community health files for all `and3rn3t` repos.

## Reusable workflows

Call from any repo's workflow:

```yaml
jobs:
  quality:
    uses: and3rn3t/.github/.github/workflows/reusable-node-verify.yml@v1
    with:
      command: pnpm lint && pnpm type-check && pnpm test && pnpm build
      package-manager: pnpm
```

| Workflow | Purpose | Key inputs |
|---|---|---|
| `reusable-actionlint.yml` | Check the workflow files | none |
| `reusable-bundle-size.yml` | Comment the change in bundle size on a PR | `build-script`, `pattern`, `package-manager` |
| `reusable-cloudflare-pages-deploy.yml` | Build and deploy to Cloudflare Pages, with previews for PRs | `project-name` (required), `build-command`, `dist-dir`; secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` |
| `reusable-codeql.yml` | CodeQL security analysis | `languages` (required, JSON array) |
| `reusable-consistency-guard.yml` | Compare baseline files with `ai-template-repo` | `files`, `mode` (fail/warn) |
| `reusable-dependency-review.yml` | PR dependency review | `fail-on-severity` (default critical) |
| `reusable-gitleaks.yml` | Look for committed secrets | none |
| `reusable-lighthouse.yml` | Lighthouse audit of a URL | `url` (required), `config-path` |
| `reusable-node-verify.yml` | Checkout → Node setup (from `.nvmrc`) → install → run command | `command` (required), `package-manager` (npm/pnpm), artifact options |
| `reusable-playwright-e2e.yml` | Playwright e2e + always-uploaded report | `command`, `package-manager`, `browsers`, `report-path`, `shard` |
| `reusable-python-test.yml` | pytest across a Python version matrix | `python-versions`, `install-command`, `test-command` |
| `reusable-release-drafter.yml` | Draft the next release from merged PRs | none |
| `reusable-site-check.yml` | Is a live page up, are its links good, how fast is it | `url` (required), `extra-lychee-args`, `lighthouse` |
| `reusable-stale.yml` | Mark and close quiet PRs; issues only if asked | `days-before-stale`, `days-before-close`, `days-before-issue-stale`, `debug-only` |
| `reusable-swiftlint.yml` | SwiftLint on a macOS runner | `config-path` |

### Changing one

1. Open a pull request. `lint.yml` checks the workflow files, and `test.yml` runs the shared workflows from the pull request against the small project in this repo. The top of `test.yml` says which ones it cannot run.
2. Merge it. Nothing reaches the other repos yet.
3. Run **Move v1** in the Actions tab. It tests `main` once more and moves the tag only when everything passed. Its summary says how to go back.

## Workflow templates

`workflow-templates/` adds its templates, such as "and3rn3t Node CI", to the New Workflow chooser in all repos.

## Defaults

`SECURITY.md` here applies to any repo that doesn't define its own. `.github/release-drafter.yml` is the default Release Drafter config for all repos.

## Conventions

Repos consuming these workflows follow the standards in [`ai-template-repo`](https://github.com/and3rn3t/ai-template-repo): AGENTS.md single-source instructions, Renovate, conventional commits, Node 24.

> This repo must be **public** for reusable workflows and templates to work across repos.
