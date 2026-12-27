import { describe, expect, it } from "vitest";
import { leadInputSchema } from "../../src/features/leads/validation";

describe("lead input", () => {
  it("trims names and supplies the initial status", () => {
    expect(leadInputSchema.parse({ name: "  Example  " })).toEqual({
      name: "Example", status: "NEW", source: "OTHER", priority: "MEDIUM",
    });
  });
  it("rejects missing names and invalid emails", () => {
    expect(leadInputSchema.safeParse({ name: " " }).success).toBe(false);
    expect(leadInputSchema.safeParse({ name: "Example", email: "invalid" }).success).toBe(false);
  });
  it("rejects unknown statuses and overlong companies", () => {
    expect(leadInputSchema.safeParse({ name: "Example", status: "OTHER" }).success).toBe(false);
    expect(leadInputSchema.safeParse({ name: "Example", company: "x".repeat(161) }).success).toBe(false);
  });
  it("validates phone, source, priority and notes", () => {
    expect(leadInputSchema.safeParse({ name: "Example", phone: "+91 98765 43210" }).success).toBe(true);
    expect(leadInputSchema.safeParse({ name: "Example", phone: "abc" }).success).toBe(false);
    expect(leadInputSchema.safeParse({ name: "Example", source: "UNKNOWN" }).success).toBe(false);
    expect(leadInputSchema.safeParse({ name: "Example", priority: "URGENT" }).success).toBe(false);
    expect(leadInputSchema.safeParse({ name: "Example", notes: "x".repeat(4001) }).success).toBe(false);
  });
});
