import { createServerFn } from "@tanstack/react-start";
import { contactSubmissionInputSchema } from "./contact.validation";

/** Public contact intake. Submission ownership and notification stay server-side. */
export const createContactSubmission = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSubmissionInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: submission, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      })
      .select("id")
      .single();

    if (error || !submission) {
      throw new Error("We couldn't save your message. Please try again.");
    }

    if (data.website) return { ok: true };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New Rebel Prompt AI contact message",
        text: `From: ${data.name}\nReply email: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `contact-${submission.id}`,
      },
    );

    return { ok: true };
  });