import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolCallLabel } from "../ToolCallLabel";

afterEach(() => {
  cleanup();
});

test("renders friendly label for str_replace_editor create", () => {
  render(
    <ToolCallLabel
      toolName="str_replace_editor"
      args={{ command: "create", path: "/src/Button.tsx" }}
    />
  );
  expect(screen.getByText("Creating file: Button.tsx")).toBeDefined();
});

test("renders friendly label for file_manager delete", () => {
  render(
    <ToolCallLabel
      toolName="file_manager"
      args={{ command: "delete", path: "/src/Old.tsx" }}
    />
  );
  expect(screen.getByText("Deleting Old.tsx")).toBeDefined();
});

test("renders fallback for missing args", () => {
  render(<ToolCallLabel toolName="str_replace_editor" />);
  expect(screen.getByText("Editing...")).toBeDefined();
});

test("renders raw tool name for unknown tools", () => {
  render(<ToolCallLabel toolName="unknown_tool" args={{}} />);
  expect(screen.getByText("unknown_tool")).toBeDefined();
});
