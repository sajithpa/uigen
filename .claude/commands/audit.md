Your goal is to update any vulnerable dependencies.

Do the following:

1. Run `npm audit` to find any vulnerable installed packages in this project.
   - Note: `npm audit` returns exit code 1 when vulnerabilities exist. This is expected — do not treat it as an error. Parse the output to identify actual vulnerabilities.
2. Run `npm audit fix` to apply non-breaking fixes.
   - Note: This also returns exit code 1 if some vulnerabilities remain unfixed. Again, expected — check the output to see what was fixed vs what remains.
3. For remaining vulnerabilities, check if they can be resolved by upgrading to the latest patch within the current major version (e.g., `npm view <pkg>@">=current <next-major>" version`). Install those if available.
4. For vulnerabilities that require a major version bump:
   - Check CLAUDE.md for architecture notes on how the package is used.
   - Assess whether the vulnerability actually affects this project's usage (e.g., a file upload CVE doesn't matter if only the streaming chat API is used).
   - Only attempt major upgrades if the vulnerability is critical/high AND affects this project's usage. Otherwise, note it as accepted risk.
5. Run `npm run test` to verify updates didn't break anything. The test suite uses vitest.
   - Note: The test suite may have pre-existing failures unrelated to dependency updates. Compare test results against the known state — only flag failures that are NEW after your changes.
   - The test exit code will be 1 if any test fails, even pre-existing ones. Do not treat this as an audit failure.
6. Run `npm run build` to verify the production build still succeeds.
   - Important: Do NOT run tests and build in parallel. If the parallel test call errors, it cancels the build call too. Run them sequentially: tests first, then build.
7. Summarize: what was fixed, what remains and why, and verification results.
