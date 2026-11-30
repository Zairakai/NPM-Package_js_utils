<p align="center">
  <img src="https://gitlab.com/zairakai/npm-packages/js-utils/-/raw/main/assets/banner.png" alt="JS Utils: utilities for arrays, strings, numbers, objects, dates, validation and formatting" width="720">
</p>

# JS Utils

[![Main][pipeline-main-badge]][pipeline-main-link]
[![Develop][pipeline-develop-badge]][pipeline-develop-link]
[![Coverage][coverage-badge]][coverage-link]

[![npm][npm-badge]][npm-link]
[![Docs][docs-badge]][docs]
[![GitLab Release][gitlab-release-badge]][gitlab-release]
[![License][license-badge]][license]

[![Node.js][node-badge]][node]
[![ESLint][eslint-badge]][eslint]
[![Prettier][prettier-badge]][prettier]
[![Vitest][vitest-badge]][vitest]
[![Knip][knip-badge]][knip]

Utilities for arrays, strings, numbers, objects, dates, validation and formatting. Inspired by Laravel's helpers, with modern TypeScript support.

## Features

- **Fluent Strings (`str`)** - Chained string manipulation (title, slug, limit, etc.)
- **Fluent Numbers (`num`)** - Formatting (currency, filesize), abbreviating, and calculations
- **Fluent Objects (`obj`)** - Dot notation access, deep merging, and state tracking (dirty/clean)
- **Enhanced Collections** - Laravel-like collection methods for arrays and maps
- **Runtime Validation (`validator`)** - Zod-powered validation with a familiar API
- **PHP-like Arrays** - Direct API parity for PHP's array functions (`array_chunk`, `array_merge`, etc.)
- **Runtime Schemas** - Pre-defined Zod schemas for common data types (Email, Phone, URL, etc.)
- **Deep Equality** - Robust deep comparison and diffing utilities
- **Type Guards** - Reliable type checking (isRecord, isEmail, etc.)
- **DateTime** - Wrapper around dayjs with useful presets

## Documentation

The [documentation site][docs] has the [usage guide](https://js-utils-4f932b.gitlab.io/guides/usage/) (in a bundler or in the browser, with examples for the fluent strings and numbers, the state tracking and the validation) and the reference of every function, class and type, generated from the source with TypeDoc, for every released version (selector at the top right, `next` is `main`). Build it with `cd docs && npm ci && npm run dev`: see [CONTRIBUTING.md](CONTRIBUTING.md#documentation-site).

## Install

```bash
npm install @zairakai/js-utils
```

To use `validator` and `schemas` features, install `zod` (optional peer dependency):

```bash
npm install zod
```

The library is made for the web (ESM and CommonJS builds, `"sideEffects": false`): the usage guide says how to import a helper, and what the browsers need.

## Development

```bash
npm test              # run vitest
npm run build         # build with tsup
npm run typecheck     # run tsc
make quality          # run full quality suite
```

See [CONTRIBUTING.md](CONTRIBUTING.md). Security reports: [SECURITY.md](SECURITY.md).

## Getting help

[![License][license-badge]][license]
[![Security Policy][security-badge]][security]
[![Issues][issues-badge]][issues]

Made by [Zairakai][ecosystem].

## Statistics

![Statistics of js-utils][stats-card]

[pipeline-main-badge]: https://gitlab.com/zairakai/npm-packages/js-utils/badges/main/pipeline.svg?ignore_skipped=true&key_text=Main
[pipeline-main-link]: https://gitlab.com/zairakai/npm-packages/js-utils/-/commits/main
[pipeline-develop-badge]: https://gitlab.com/zairakai/npm-packages/js-utils/badges/develop/pipeline.svg?ignore_skipped=true&key_text=Develop
[pipeline-develop-link]: https://gitlab.com/zairakai/npm-packages/js-utils/-/commits/develop
[coverage-badge]: https://gitlab.com/zairakai/npm-packages/js-utils/badges/main/coverage.svg
[coverage-link]: https://gitlab.com/zairakai/npm-packages/js-utils/-/pipelines?ref=main
[npm-badge]: https://img.shields.io/npm/v/@zairakai/js-utils
[npm-link]: https://www.npmjs.com/package/@zairakai/js-utils
[gitlab-release-badge]: https://img.shields.io/gitlab/v/release/zairakai/npm-packages/js-utils?logo=gitlab
[gitlab-release]: https://gitlab.com/zairakai/npm-packages/js-utils/-/releases
[license-badge]: https://img.shields.io/badge/license-MIT-blue.svg
[license]: ./LICENSE
[security-badge]: https://img.shields.io/badge/security-scanned-green.svg
[security]: ./SECURITY.md
[issues-badge]: https://img.shields.io/gitlab/issues/open-raw/zairakai%2Fnpm-packages%2Fjs-utils?logo=gitlab&label=Issues
[issues]: https://gitlab.com/zairakai/npm-packages/js-utils/-/issues
[node-badge]: https://img.shields.io/badge/node.js-%3E%3D24-green.svg?logo=node.js
[node]: https://nodejs.org
[eslint-badge]: https://img.shields.io/badge/code%20style-eslint-4B32C3.svg?logo=eslint
[eslint]: https://eslint.org
[prettier-badge]: https://img.shields.io/badge/formatter-prettier-F7B93E.svg?logo=prettier
[prettier]: https://prettier.io
[vitest-badge]: https://img.shields.io/badge/test-vitest-6E9F18.svg?logo=vitest
[vitest]: https://vitest.dev
[knip-badge]: https://img.shields.io/badge/dead%20code-knip-EC4899.svg
[knip]: https://knip.dev
[ecosystem]: https://gitlab.com/zairakai
[docs]: https://js-utils-4f932b.gitlab.io
[docs-badge]: https://img.shields.io/badge/docs-online-blue
[stats-card]: https://gitlab.com/zairakai/gitlab-profile/-/raw/main/assets/projects/js-utils.svg
