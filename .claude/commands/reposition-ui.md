I want to change the position of a UI element. Here is what I need:

$ARGUMENTS

Follow these steps strictly:

1. FIND THE COMPONENT: Search the codebase for the text or element described above. Identify the exact file and line.

2. TRACE THE FULL PARENT CHAIN: Starting from the target element, read every parent component up to the root layout. Map out the complete DOM hierarchy with all CSS classes. Do NOT guess — read each file.

3. CHECK FOR WRAPPER COMPONENTS THAT BREAK CSS: Identify any wrapper components in the chain that inject their own internal DOM (e.g., Radix ScrollArea adds a `display: table` wrapper, Radix Dialog adds overlay divs, ResizablePanel uses inline styles). Read the actual UI component source files (e.g., components/ui/scroll-area.tsx) to understand what DOM they produce. These wrappers often break height inheritance, flex layouts, and percentage-based sizing.

4. CHOOSE THE RIGHT FIX:
   - If the element is inside a scroll container (ScrollArea, overflow-auto/scroll div) and needs centering: conditionally render it OUTSIDE the scroll container. Scroll containers do not propagate height to children for centering.
   - If the element is in a normal flex/grid container: use standard flex/grid centering (items-center, justify-center, flex-1).
   - Always ensure every ancestor in the chain has explicit height (h-full, h-screen, flex-1) — broken height chains are the #1 cause of failed centering.
   - Add min-h-0 to flex children that need to shrink below content size.

5. DO NOT:
   - Do not try to fix scroll container centering with CSS selectors targeting internal Radix/library DOM (e.g., [data-radix-scroll-area-viewport]>div). These are fragile and often don't work.
   - Do not add min-h-full or h-full to children inside scroll viewports — scroll containers don't give their children a resolvable height.
   - Do not attempt multiple incremental CSS tweaks. If the first approach doesn't address the root cause (e.g., a scroll container wrapping the element), switch strategy immediately.
   - Do not stack up dev servers on different ports. Kill existing servers before starting new ones.

6. VERIFY: After making changes, confirm the fix addresses the root cause (broken height chain or scroll container interference), not just symptoms.
