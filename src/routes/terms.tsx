import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Rebel Prompt AI" },
      {
        name: "description",
        content: "Terms for creating an account and using Rebel Prompt AI prompt tools and plans.",
      },
      { property: "og:title", content: "Terms of Service — Rebel Prompt AI" },
      {
        property: "og:description",
        content: "Review the terms for using Rebel Prompt AI.",
      },
      { property: "og:url", content: "https://rebelpromptforge.lovable.app/terms" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://rebelpromptforge.lovable.app/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border glass">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg forge-gradient shadow-glow"><Zap className="size-4 text-white" aria-hidden /></span>
            <span className="font-display text-[15px] font-bold tracking-tight">Rebel Prompt AI</span>
          </Link>
          <nav className="ml-auto flex items-center gap-2" aria-label="Main">
            <Button asChild variant="ghost" size="sm"><Link to="/pricing">Pricing</Link></Button>
            <Button asChild variant="ghost" size="sm"><Link to="/faq">FAQ</Link></Button>
            <Button asChild variant="outline" size="sm"><Link to="/contact">Contact</Link></Button>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="border-b border-border pb-7">
          <p className="text-sm font-medium text-primary">Rebel Prompt AI · Effective December 13, 2026</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Terms of Service</h1>
          <p className="mt-3 text-muted-foreground">These terms describe the basic rules for using Rebel Prompt AI.</p>
        </div>
        <div className="legal-copy divide-y divide-border">
          <section>
            <h2>Using the service</h2>
            <p>By creating an account or using Rebel Prompt AI, you agree to these terms. You must provide accurate account information, protect your sign-in credentials and be responsible for activity under your account. Contact us if you believe your account has been accessed without permission.</p>
          </section>
          <section>
            <h2>Your content and AI results</h2>
            <p>You are responsible for the material and instructions you submit and for checking whether you have permission to use them. Do not submit passwords, payment-card details, confidential information you are not authorized to share, or content that violates another person’s rights or applicable rules.</p>
            <p>Prompts and instructions are processed by an AI service and the model provider used for the feature. AI-generated results can be inaccurate, incomplete or unsuitable for your situation. Review every result before relying on it, publishing it or using it to make a decision; the service does not provide professional advice.</p>
          </section>
          <section>
            <h2>Acceptable use</h2>
            <p>Use the service lawfully and do not try to disrupt it, bypass account protections, access another person’s data, or use the tools to create or facilitate harmful or unlawful activity. We may investigate activity that threatens users or the service and may restrict access when needed to protect them.</p>
          </section>
          <section>
            <h2>Plans and payments</h2>
            <p>Available plan features and prices are shown on the <Link to="/pricing" className="underline underline-offset-4 hover:text-foreground">Pricing page</Link> when you choose a plan. Payments are processed through Razorpay. A checkout charges the displayed amount for the selected billing option; purchases are not set up as automatic recurring charges by this service.</p>
            <p>Rebel Prompt AI records the selected plan and payment references to manage your account and show payment history. If a charge or plan status appears incorrect, contact us through the <Link to="/contact" className="underline underline-offset-4 hover:text-foreground">contact page</Link> and include the payment reference, not your password or full card details.</p>
          </section>
          <section>
            <h2>Availability and changes</h2>
            <p>Features may change as the service is maintained and improved. We may temporarily limit or suspend access to protect the service, respond to misuse or address operational issues. We will update these terms when the rules change, and the effective date above will be revised.</p>
          </section>
          <section>
            <h2>Privacy and contact</h2>
            <p>Our <Link to="/privacy" className="underline underline-offset-4 hover:text-foreground">Privacy Policy</Link> explains how account, prompt, payment and visit information is handled. For a question about these terms or the service, use the <Link to="/contact" className="underline underline-offset-4 hover:text-foreground">contact page</Link>.</p>
          </section>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">These are service terms for Rebel Prompt AI and are not a substitute for legal advice tailored to your business or location.</p>
      </main>
      <footer className="border-t border-border px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Rebel Prompt AI</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
          <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
          <Link to="/terms" className="hover:text-foreground">Terms</Link>
          <span className="ml-auto">© {new Date().getFullYear()} Rebel Prompt AI</span>
        </div>
      </footer>
    </div>
  );
}