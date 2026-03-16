import { getToolCallLabel } from "@/lib/tool-call-label";

export function ToolCallLabel({
  toolName,
  args,
}: {
  toolName: string;
  args?: Record<string, unknown>;
}) {
  return (
    <span className="text-neutral-700">{getToolCallLabel(toolName, args)}</span>
  );
}
