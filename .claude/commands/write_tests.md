Write tests for $ARGUMENTS

## Instructions

1. **Read the source file** thoroughly before writing any tests. Understand all code paths, edge cases, and dependencies.

2. **Read existing test files** (`src/**/__tests__/*.test.{ts,tsx}`) to match the project's testing conventions.

3. **Test file location**: Place tests in a `__tests__` directory adjacent to the source file. Name the file `<source-file>.test.ts` (or `.test.tsx` if React rendering is needed).

4. **Testing stack**: vitest + @testing-library/react. Use `renderHook` from `@testing-library/react` for hooks. Use `render`/`screen` for components.

5. **Mocking conventions**:
   - Declare mock functions (e.g. `const mockFn = vi.fn()`) at module scope, above `vi.mock()` calls.
   - Use `vi.mock()` at the top level for module mocking. Inside the mock factory, delegate to the module-scoped mock functions so tests can configure behavior per-test.
   - Call `vi.clearAllMocks()` in `beforeEach`.
   - For Next.js modules (`next/navigation`, `next/headers`, etc.), provide inline mock factories.
   - For server-only modules, mock with `vi.mock("server-only", () => ({}))`.

6. **What to test**:
   - All distinct code paths (success, failure, edge cases).
   - Return values and side effects (e.g. router navigation, function calls).
   - Loading/async state transitions (e.g. `isLoading` set and reset).
   - Error resilience (e.g. `finally` blocks still execute when promises reject).
   - Boundary conditions (e.g. empty arrays, null returns).

7. **Run the tests** after writing them: `npx vitest run <test-file-path>`. Fix any failures before finishing.
