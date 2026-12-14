
import { describe, expect, it } from "vitest";
import { greet } from "./greet";

describe("greet", () => {
  it("greets by name", () => {
    expect(greet("  Sara ")).toBe("Hello, Sara!");
  });

  it("falls back when the name is empty", () => {
    expect(greet("")).toBe("Hello, world!");
  });
});