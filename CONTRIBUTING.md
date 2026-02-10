# Contributing

Thank you for considering a contribution. Please read this document and the linked resources before submitting work.

## Before You Start

- Open an issue first for non-trivial changes so we can align on approach. For bugs, check existing issues to avoid duplicates.
- Keep pull requests **focused and small** so they are easier to review. Prefer a series of small PRs over one large one.
- Ensure your change is **complete and self-contained**: it should not leave the codebase in a broken or half-finished state. Each PR should be mergeable and shippable on its own. (Balancing "small" with "complete" is left to the contributor; when in doubt, open an issue to discuss scope.)

## Code Standards

- Follow the existing style in the file you are editing. We use ESLint; run `npm run lint` before submitting.
- Prefer clarity over cleverness. Optimize for readability and long-term maintainability.
- New features should include minimal documentation or usage in the README where relevant. Do not add documentation for every small change; use your judgment.

## Pull Request Process

1. Branch from the default branch (usually `main`). Name your branch descriptively, e.g. `fix/button-state` or `feat/add-filter`.
2. Fill out the pull request template completely. Incomplete templates may delay review.
3. Ensure CI passes. If it does not, fix the failures before requesting review.
4. Request review from at least one maintainer. If no maintainer is assigned within a few days, you may ping in the PR or in the project chat.
5. Address review feedback promptly. If you disagree, discuss in the PR thread; do not force-push over existing comments without replying.

## Scope and Backwards Compatibility

- Avoid breaking changes when possible. If you must break the public API or behavior, discuss it in an issue first and note it clearly in the PR and release notes.
- Do not expand the scope of the project without prior discussion. Features that fit the current roadmap are preferred; others may be deferred or declined.

## Recognition

Contributors are acknowledged in release notes and in the repository. Sustained, high-quality contributions may lead to an invitation to join the maintainer team, at the discretion of current maintainers.
