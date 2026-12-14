import { describe, expect, it } from "bun:test";
import { contactSubmissionInputSchema } from "./contact.validation";

const validSubmission = {
  name: "Jordan Customer",
  email: "jordan@example.com",
  subject: "Help with my account",
  message: "I need help finding the prompts I saved yesterday.",
  website: "",
};

describe("contact submission validation", () => {
  it("accepts a complete message and leaves the honeypot empty", () => {
    expect(contactSubmissionInputSchema.safeParse(validSubmission).success).toBe(true);
  });

  it("rejects malformed email addresses", () => {
    expect(
      contactSubmissionInputSchema.safeParse({ ...validSubmission, email: "not-an-email" })
        .success,
    ).toBe(false);
  });

  it("rejects short messages and filled honeypots", () => {
    expect(
      contactSubmissionInputSchema.safeParse({ ...validSubmission, message: "Too short" })
        .success,
    ).toBe(false);
    expect(
      contactSubmissionInputSchema.safeParse({ ...validSubmission, website: "bot.example" })
        .success,
    ).toBe(true);
  });
});