Evaluate and improve the AI component generation prompt by testing it in the browser.

$ARGUMENTS

Follow these steps strictly:

## 1. READ THE CURRENT PROMPT

Read `src/lib/prompts/generation.tsx` to understand the current system prompt sent to the AI.

## 2. START THE DEV SERVER (if not running)

Check if localhost:3000 is reachable. If not, run `npm run dev:daemon` and wait for it to be ready.

## 3. OPEN THE BROWSER AND TEST

- Navigate to `http://localhost:3000` using Playwright.
- If the user provided a specific component to test via $ARGUMENTS, use that. Otherwise use this default prompt:
  "Create a pricing card component for Turtle Mocha in a coffee shop with three tiers: small ($4.99), medium ($6.49), and large ($7.49). Each card should have a title, price, a list of features, and a CTA button."
- Type the prompt into the chat input and submit it.
- Wait for generation to complete (wait for "Generating..." text to disappear, up to 60 seconds).
- Take a screenshot of the preview to evaluate the visual output.
- Click on the "Code" tab and review the generated source code.

## 4. IDENTIFY ISSUES

Evaluate the generated component against these criteria. Focus on whichever aspect the user specifies in $ARGUMENTS, or evaluate all of them if unspecified:

**Visual styling:**
- Does it look like a generic Tailwind template, or does it feel crafted and original?
- Is there a cohesive color story beyond blue/white/gray?
- Is typography hierarchy strong (contrasting sizes, mixed weights)?
- Are spacing and layout choices interesting (asymmetric whitespace, breathing room)?
- Do surfaces use creative depth (layered shadows, rings, borders) vs default shadow-md?
- Do buttons and interactive elements have personality?

**Code quality:**
- Is the code well-structured with proper component decomposition?
- Are Tailwind classes used correctly without hardcoded styles?
- Does App.jsx properly import and compose sub-components?
- Are imports using the '@/' alias correctly?

**Functionality:**
- Does the component render without errors?
- Are all requested features present?
- Is the component responsive?

## 5. UPDATE THE PROMPT

Based on the issues found, edit `src/lib/prompts/generation.tsx` to address them:
- Be specific and actionable in prompt instructions — vague advice gets ignored by the model.
- Organize guidelines into clear sections with bold headers.
- Include concrete Tailwind class examples (e.g., "use `text-5xl font-light` for display prices" not just "make text bigger").
- Add "avoid" instructions for specific anti-patterns observed.
- Keep technical requirements (file structure, imports, etc.) separate from styling guidelines.

## 6. RE-TEST

- Navigate to `http://localhost:3000` to get a fresh session.
- Submit the same component request again.
- Wait for generation to complete and take a screenshot.
- Compare before vs after and report findings to the user.

## IMPORTANT NOTES

- Always take screenshots before and after to provide visual evidence.
- Do not change technical requirements in the prompt (file structure, import aliases, etc.) unless they are broken.
- Keep the prompt concise — the model performs better with focused, well-structured instructions than with walls of text.
- If the user specifies a focus area (e.g., "only evaluate visual styling"), restrict your changes to that area.
