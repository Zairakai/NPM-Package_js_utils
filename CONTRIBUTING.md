# Contributing

> This project follows the [Zairakai Global Contributing Guide][handbook-contributing].  
> Please read it before contributing. The sections below document project-specific workflow.

---

## Development Workflow

| Step | Command / Action | Description |
| :--- | :--- | :--- |
| **1. Install** | `npm install` | Install dependencies and set up git hooks. |
| **2. Branch** | `git checkout -b feature/#TICKET-name` | Create a feature branch from `develop`. |
| **3. Code** | *(your IDE)* | Implement your changes following quality standards. |
| **4. Quality** | `make quality` | Run the full quality gate. |
| **5. Test** | `make test-all` | Ensure all tests (Vitest + BATS) are passing. |
| **6. Commit** | `git commit -m "type(scope): #TICKET subject"` | Use [Conventional Commits][git-rules] format. |
| **7. Push** | `git push origin feature/#TICKET-name` | Push and open a Merge Request to `develop`. |

---

## Types of Contributions

| Type | Guidelines |
| :--- | :--- |
| **Bug Reports** | Use the issue template. Include minimal reproduction steps, expected vs actual behavior, and environment details (Node.js version). |
| **Feature Requests** | Describe the use case. Must fit the scope (utility functions, Laravel-style helpers, TypeScript). |
| **String Helpers** | In `src/str.ts`. Use camelCase. No `any`. Add JSDoc. Maintain backward compatibility. |
| **Number / Array Helpers** | In `src/number.ts` or `src/arrays.ts`. Cover edge cases (empty, NaN, null) in Vitest tests. |
| **Validation / Format** | In `src/validators.ts` or `src/formatters.ts`. Add no new dependency unless it is justified. |
| **Types & Exports** | Keep `src/index.ts` exports stable. Breaking changes require major version bump. |

---

## Quality Targets

| Command | Tool | Description |
| :--- | :--- | :--- |
| `make quality` | All | Full static analysis and formatting gate. |
| `make quality-fix` | All | Apply the fixes that the tools can make. |
| `make eslint` | ESLint | Run JS/TS static analysis. |
| `make prettier` | Prettier | Check code formatting. |
| `make typecheck` | TSC | Run TypeScript type checking. |
| `make knip` | Knip | Detect dead code and unused dependencies. |
| `make markdownlint` | Markdownlint | Validate Markdown documentation. |
| `make test` | Vitest | Run the unit tests. |
| `make test-coverage` | Vitest | Run the unit tests with the coverage report (`coverage/`): 75 % at least, as the base requires. |
| `make bats` | BATS | Run shell script integration tests. |

---

## Documentation site

The site has a usage guide and the reference of the API. The reference is **generated** from the source by TypeDoc, so it cannot drift from the code: write the TSDoc comment of a function where the function is written.

| Where | What |
| :--- | :--- |
| `docs/data/guides/*.md` | The guides, written by hand, with their own front matter. |
| `docs/astro.extend.mjs` | The reference of the API (TypeDoc and its options). Not published by the setup. |
| `docs/data/site.json` | What the site says that `package.json` does not. |
| The rest of `docs/` | The generic part of the site, published by `@zairakai/js-dev-tools` (`setup-project.sh --publish=docs`): do not edit it here. |

- Try the site: in the Node image, `cd docs && npm ci && npm run build`, then serve `docs/dist`.
- The job `pages` of the pipeline builds the site of every released version from its own tag, and of `main` as `next`. Only the latest version is indexed.
- The pages, the assets and `docs/node_modules` are not committed.

---

[handbook-contributing]: https://gitlab.com/zairakai/handbook/-/blob/main/CONTRIBUTING.md
[git-rules]: https://gitlab.com/zairakai/handbook/-/blob/main/policies/git-rules.md
