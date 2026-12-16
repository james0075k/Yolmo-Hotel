import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("cn (tailwind-merge with Yolmo tokens)", () => {
  it("keeps a token font size AND a colour (regression: invisible button text)", () => {
    const out = cn("text-body text-on-fg");
    expect(out).toContain("text-body");
    expect(out).toContain("text-on-fg");
  });

  it("still lets a later font-size token win over an earlier one", () => {
    expect(cn("text-body", "text-lead")).toBe("text-lead");
  });

  it("keeps an eyebrow size and a tracking token together", () => {
    const out = cn("text-eyebrow tracking-eyebrow text-muted");
    expect(out).toContain("text-eyebrow");
    expect(out).toContain("tracking-eyebrow");
    expect(out).toContain("text-muted");
  });

  it("lets a className override a colour", () => {
    expect(cn("text-fg", "text-muted")).toBe("text-muted");
  });
});
