# Maintainer notes

This file is for current and prospective maintainers. It is not a substitute for GOVERNANCE.md or CONTRIBUTING.md but adds operational context.

## Triage

- Label issues promptly (bug, enhancement, question, roadmap). Close duplicates with a short comment and link.
- Not every issue needs to be fixed; "wontfix" or "out of scope" with a polite explanation is acceptable. Refer to ROADMAP and CONTRIBUTING for scope.
- PRs that expand scope significantly or introduce new long-term maintenance burden (e.g. new dependencies, new supported environments) should be discussed before merge. When in doubt, ask for an issue or RFC first.

## Review

- Aim for a first response within a few days. If you cannot review soon, say so or assign someone else.
- Prefer approving with minor suggestions in follow-up PRs over blocking on nits, so that momentum is preserved. Reserve "request changes" for substantive issues.
- Ensure CI is green and the PR template is meaningfully filled. It is okay to ask for a summary or checklist update before deep review.

## Releases

- We do not have a fixed release schedule. Cut a release when there are enough changes or when a user/maintainer needs a versioned artifact.
- Update CHANGELOG.md for each release. Keep "Unreleased" accurate so that release day is just a copy-paste and tag.
- Tag with semantic versions. We are pre-1.0; minor versions can include breaking changes with a note in the changelog.

## Long-term health

- Prefer a small, stable dependency set. Before adding a dependency, consider maintenance burden (release cadence, license, size).
- Avoid accepting features that only one party needs unless they are willing to own documentation and long-term support. "We can revisit when there is more demand" is a valid response.
- If the project becomes unmaintainable or is superseded, document that in the README and consider archiving the repo rather than leaving it in a broken or misleading state.
