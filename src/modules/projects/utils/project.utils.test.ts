import { describe, expect, it } from "vitest";
import { sortProjects } from "./project.utils";

describe("sortProjects", () => {
  it("puts live projects first, then newest, then title, without mutating the input", () => {
    const input = [
      { year: 2024, title: "publicado", liveUrl: "https://example.com" },
      { year: 2026, title: "nuevo" },
      { year: 2026, title: "anterior" },
    ];
    expect(sortProjects(input).map((i) => i.title)).toEqual([
      "publicado",
      "anterior",
      "nuevo",
    ]);
    expect(input[0]?.title).toBe("publicado");
  });
});
