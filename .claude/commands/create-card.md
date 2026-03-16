Create a card component with a title and description. Here are the details:

$ARGUMENTS

Follow these steps strictly:

1. DETERMINE THE TARGET FILE: If the user specifies a file, use it. Otherwise, create the card in `src/components/ui/Card.tsx`.

2. CREATE THE CARD COMPONENT with these requirements:
   - Accept `title` (string) and `description` (string) as required props
   - Accept optional `className` prop for custom styling
   - Accept optional `children` prop for additional content below the description
   - Use the project's existing shadcn/ui style conventions (Tailwind CSS, neutral color palette, rounded-xl, border-neutral-200, shadow-sm)
   - Export as a named export

3. CARD STRUCTURE:
   - Outer container: white background, rounded corners, subtle border and shadow, padding
   - Title: rendered as an `h3`, semibold, neutral-900
   - Description: rendered as a `p`, text-sm, neutral-500, with top margin
   - Children slot: rendered below description if provided

4. STYLE GUIDELINES:
   - Match the existing UI style in `src/components/chat/MessageList.tsx` (bg-white, border-neutral-200, shadow-sm, rounded-xl)
   - Use the `cn()` utility from `@/lib/utils` for merging classNames
   - Keep the component minimal — no unnecessary wrappers or abstractions

5. DO NOT:
   - Do not add hover effects, click handlers, or interactivity unless explicitly requested
   - Do not create a separate CSS file — use Tailwind classes only
   - Do not add default placeholder text for title or description
   - Do not over-engineer with variants or complex prop APIs unless asked
