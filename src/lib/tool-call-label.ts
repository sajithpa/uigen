function basename(path: string): string {
  const parts = path.split("/");
  return parts[parts.length - 1] || path;
}

export function getToolCallLabel(
  toolName: string,
  args?: Record<string, unknown>
): string {
  if (toolName === "str_replace_editor") {
    if (!args || !args.command) return "Editing...";
    const file = args.path ? basename(args.path as string) : "unknown file";
    switch (args.command) {
      case "create":
        return `Creating file: ${file}`;
      case "str_replace":
      case "insert":
        return `Editing ${file}`;
      case "view":
        return `Viewing ${file}`;
      case "undo_edit":
        return `Undoing edit: ${file}`;
      default:
        return "Editing...";
    }
  }

  if (toolName === "file_manager") {
    if (!args || !args.command) return "Managing files...";
    switch (args.command) {
      case "rename": {
        const oldName = args.old_path
          ? basename(args.old_path as string)
          : "unknown file";
        const newName = args.new_path
          ? basename(args.new_path as string)
          : "unknown file";
        return `Renaming ${oldName} → ${newName}`;
      }
      case "delete": {
        const file = args.path
          ? basename(args.path as string)
          : "unknown file";
        return `Deleting ${file}`;
      }
      default:
        return "Managing files...";
    }
  }

  return toolName;
}
