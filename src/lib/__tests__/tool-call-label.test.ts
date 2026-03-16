import { test, expect } from "vitest";
import { getToolCallLabel } from "../tool-call-label";

test("str_replace_editor create returns Creating file label", () => {
  expect(
    getToolCallLabel("str_replace_editor", {
      command: "create",
      path: "/src/components/Button.tsx",
    })
  ).toBe("Creating file: Button.tsx");
});

test("str_replace_editor str_replace returns Editing label", () => {
  expect(
    getToolCallLabel("str_replace_editor", {
      command: "str_replace",
      path: "/src/App.tsx",
    })
  ).toBe("Editing App.tsx");
});

test("str_replace_editor insert returns Editing label", () => {
  expect(
    getToolCallLabel("str_replace_editor", {
      command: "insert",
      path: "/src/App.tsx",
    })
  ).toBe("Editing App.tsx");
});

test("str_replace_editor view returns Viewing label", () => {
  expect(
    getToolCallLabel("str_replace_editor", {
      command: "view",
      path: "/src/utils/helpers.ts",
    })
  ).toBe("Viewing helpers.ts");
});

test("str_replace_editor undo_edit returns Undoing edit label", () => {
  expect(
    getToolCallLabel("str_replace_editor", {
      command: "undo_edit",
      path: "/src/App.tsx",
    })
  ).toBe("Undoing edit: App.tsx");
});

test("str_replace_editor with no args returns Editing...", () => {
  expect(getToolCallLabel("str_replace_editor")).toBe("Editing...");
});

test("str_replace_editor with empty args returns Editing...", () => {
  expect(getToolCallLabel("str_replace_editor", {})).toBe("Editing...");
});

test("str_replace_editor with missing path shows unknown file", () => {
  expect(
    getToolCallLabel("str_replace_editor", { command: "create" })
  ).toBe("Creating file: unknown file");
});

test("file_manager rename returns Renaming label", () => {
  expect(
    getToolCallLabel("file_manager", {
      command: "rename",
      old_path: "/src/old.tsx",
      new_path: "/src/new.tsx",
    })
  ).toBe("Renaming old.tsx → new.tsx");
});

test("file_manager delete returns Deleting label", () => {
  expect(
    getToolCallLabel("file_manager", {
      command: "delete",
      path: "/src/Button.tsx",
    })
  ).toBe("Deleting Button.tsx");
});

test("file_manager with no args returns Managing files...", () => {
  expect(getToolCallLabel("file_manager")).toBe("Managing files...");
});

test("file_manager with empty args returns Managing files...", () => {
  expect(getToolCallLabel("file_manager", {})).toBe("Managing files...");
});

test("unknown tool returns raw tool name", () => {
  expect(getToolCallLabel("some_other_tool", { foo: "bar" })).toBe(
    "some_other_tool"
  );
});

test("handles deep paths correctly", () => {
  expect(
    getToolCallLabel("str_replace_editor", {
      command: "create",
      path: "/src/components/ui/buttons/PrimaryButton.tsx",
    })
  ).toBe("Creating file: PrimaryButton.tsx");
});
