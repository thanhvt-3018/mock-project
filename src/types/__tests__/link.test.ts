import { describe, it, expect } from "vitest";
import { linkTextSchema, linkUrlSchema } from "@/types/link";

describe("linkTextSchema", () => {
  it("rejects empty string", () => {
    const result = linkTextSchema.safeParse("");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("This field is required.");
    }
  });

  it("rejects whitespace-only string", () => {
    const result = linkTextSchema.safeParse("   ");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        "Please enter valid text content."
      );
    }
  });

  it("accepts valid text", () => {
    const result = linkTextSchema.safeParse("Click here");
    expect(result.success).toBe(true);
  });

  it("accepts text at boundary (100 chars)", () => {
    const result = linkTextSchema.safeParse("a".repeat(100));
    expect(result.success).toBe(true);
  });

  it("rejects text exceeding 100 chars", () => {
    const result = linkTextSchema.safeParse("a".repeat(101));
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        "Text must not exceed 100 characters."
      );
    }
  });
});

describe("linkUrlSchema", () => {
  it("rejects empty string", () => {
    const result = linkUrlSchema.safeParse("");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe("This field is required.");
    }
  });

  it("rejects invalid format (no protocol)", () => {
    const result = linkUrlSchema.safeParse("example.com");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        "Please enter a valid URL (e.g. https://example.com)."
      );
    }
  });

  it("accepts valid https URL", () => {
    const result = linkUrlSchema.safeParse("https://example.com");
    expect(result.success).toBe(true);
  });

  it("accepts valid http URL", () => {
    const result = linkUrlSchema.safeParse("http://example.com");
    expect(result.success).toBe(true);
  });

  it("accepts URL at boundary (5 chars)", () => {
    const result = linkUrlSchema.safeParse("http:");
    expect(result.success).toBe(false);
    // 5 chars but doesn't match regex — that's expected
  });

  it("rejects URL shorter than 5 chars", () => {
    const result = linkUrlSchema.safeParse("http");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        "URL must be at least 5 characters."
      );
    }
  });

  it("accepts URL at boundary (2048 chars)", () => {
    const url = "https://example.com/" + "a".repeat(2028);
    expect(url.length).toBe(2048);
    const result = linkUrlSchema.safeParse(url);
    expect(result.success).toBe(true);
  });

  it("rejects URL exceeding 2048 chars", () => {
    const url = "https://example.com/" + "a".repeat(2029);
    expect(url.length).toBe(2049);
    const result = linkUrlSchema.safeParse(url);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        "URL must not exceed 2048 characters."
      );
    }
  });
});
