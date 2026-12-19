import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Loader2, Send, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createContactSubmission } from "@/lib/contact.functions";
import {
  contactSubmissionInputSchema,
  type ContactSubmissionInput,
} from "@/lib/contact.validation";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Rebel Prompt AI" },
      {
        name: "description",
        content: "Send a question or message to the Rebel Prompt AI team.",
      },
      { property: "og:title", content: "Contact — Rebel Prompt AI" },
      {
        property: "og:description",
        content: "Get in touch with the Rebel Prompt AI team.",
      },
      { property: "og:url", content: "https://rebelpromptforge.lovable.app/contact" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://rebelpromptforge.lovable.app/contact" }],
  }),
  component: ContactPage,
});

type ContactFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

const INITIAL_FIELDS: ContactFields = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

function ContactPage() {
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [sent, setSent] = useState(false);
  const [validationError, setValidationError] = useState("");
  const submitContact = useServerFn(createContactSubmission);
  const submission = useMutation({
    mutationFn: (data: ContactSubmissionInput) => submitContact({ data }),
    onSuccess: () => {
      setSent(true);
      setFields(INITIAL_FIELDS);
    },
  });

  function updateField(field: keyof ContactFields, value: string) {
    setSent(false);
    setValidationError("");
    setFields((current) => ({ ...current, [field]: value }));
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSubmissionInputSchema.safeParse(fields);
    if (!result.success) {
      setValidationError(result.error.issues[0]?.message ?? "Check the form fields and try again.");
      return;
    }
    setValidationError("");
    submission.mutate(result.data);
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border glass">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg forge-gradient shadow-glow">
              <Zap className="size-4 text-white" aria-hidden />
            </span>
            <span className="font-display text-[15px] font-bold tracking-tight">Rebel Prompt AI</span>
          </Link>
          <nav className="ml-auto flex items-center gap-2" aria-label="Main">
            <Button asChild variant="ghost" size="sm">
              <Link to="/pricing">Pricing</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/faq">FAQ</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary">We’re listening</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Contact us
          </h1>
          <p className="mt-3 text-muted-foreground">
            Send a question about your account, prompts, plans or anything else. Please don’t include
            passwords or full payment-card details.
          </p>
        </div>

        <form className="panel mt-8 space-y-5 p-5 sm:p-7" onSubmit={onSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-name">Your name</Label>
              <Input
                id="contact-name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                value={fields.name}
                onChange={(event) => updateField("name", event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email for a reply</Label>
              <Input
                id="contact-email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={fields.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-subject">Subject</Label>
            <Input
              id="contact-subject"
              required
              minLength={5}
              maxLength={120}
              value={fields.subject}
              onChange={(event) => updateField("subject", event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-message">Message</Label>
            <Textarea
              id="contact-message"
              required
              minLength={20}
              maxLength={5000}
              rows={7}
              value={fields.message}
              onChange={(event) => updateField("message", event.target.value)}
            />
            <p className="text-xs text-muted-foreground">20 to 5,000 characters.</p>
          </div>

          <div className="hidden" aria-hidden="true">
            <Label htmlFor="contact-website">Leave this field empty</Label>
            <Input
              id="contact-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={fields.website}
              onChange={(event) => updateField("website", event.target.value)}
            />
          </div>

          {(validationError || submission.isError) && (
            <p className="text-sm text-destructive" role="alert">
              {validationError || (submission.error instanceof Error
                ? submission.error.message
                : "We couldn't send your message. Please try again.")}
            </p>
          )}
          {sent && (
            <p className="rounded-lg border border-success/30 bg-success/10 p-3 text-sm text-foreground" role="status">
              Thanks — your message has been received.
            </p>
          )}

          <Button type="submit" disabled={submission.isPending}>
            {submission.isPending ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : (
              <Send className="size-4" aria-hidden />
            )}
            {submission.isPending ? "Sending…" : "Send message"}
          </Button>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Submitting this form sends your message to the project owner. See our{" "}
            <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground">
              Privacy Policy
            </Link>{" "}
            and <Link to="/terms" className="underline underline-offset-4 hover:text-foreground">Terms of Service</Link>.
          </p>
        </form>

        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          <Link to="/faq" className="inline-flex items-center gap-1 text-primary hover:underline">
            Browse common questions <ArrowRight className="size-4" aria-hidden />
          </Link>
          <Link to="/" className="text-muted-foreground hover:text-foreground">Back to home</Link>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

function PublicFooter() {
  return (
    <footer className="border-t border-border px-4 py-6 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Rebel Prompt AI</Link>
        <Link to="/faq" className="hover:text-foreground">FAQ</Link>
        <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
        <Link to="/terms" className="hover:text-foreground">Terms</Link>
        <span className="ml-auto">© {new Date().getFullYear()} Rebel Prompt AI</span>
      </div>
    </footer>
  );
}