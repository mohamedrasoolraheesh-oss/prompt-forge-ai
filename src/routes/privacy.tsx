import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Rebel Prompt AI" },
      {
        name: "description",
        content: "How Rebel Prompt AI collects, uses and shares information when you use the service.",
      },
      { property: "og:title", content: "Privacy Policy — Rebel Prompt AI" },
      {
        property: "og:description",
        content: "Learn how Rebel Prompt AI handles account, prompt, payment and visit information.",
      },
      { property: "og:url", content: "https://rebelpromptforge.lovable.app/privacy" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://rebelpromptforge.lovable.app/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PublicPage title="Privacy Policy" intro="How information is handled when you use Rebel Prompt AI." updated="December 13, 2026">
      <section>
        <h2>Information used by the service</h2>
        <p>When you create an account, the sign-in service processes your email address, sign-in credentials and any profile details you provide. Rebel Prompt AI associates your saved prompts, prompt versions, scores, tests, run history and preferences with your account so you can use them in your workspace.</p>
        <p>If you contact us, we collect the name, reply email, subject and message you submit. Contact messages are stored so the project owner can review and respond. A notification about a new message is sent to the project owner when the email service accepts it.</p>
        <p>When you use AI features, the text and instructions you submit, together with the information needed to run the selected feature, are sent through the AI service to the model provider used for that request. The app can use models provided by OpenAI or Google. Avoid submitting secrets or information you are not authorized to share with those services.</p>
        <p>For a paid plan, checkout is provided by Razorpay. Rebel Prompt AI records plan, billing cycle, amount, payment status and payment/order references. Payment credentials are entered with Razorpay and are not collected in Rebel Prompt AI’s checkout form.</p>
      </section>

      <section>
        <h2>Why information is used and who receives it</h2>
        <p>Information is used to provide accounts, save and retrieve your work, run requested AI features, process payments, answer support requests, maintain the service and protect it from misuse. The information described above is shared with the relevant sign-in, AI, payment, email, hosting, font and analytics providers when their services are used.</p>
        <p>Google Fonts supplies the typefaces used on the site; loading those fonts sends a request to Google. Razorpay receives information needed to open and process checkout. The model provider receives the input needed to produce the result you request. Their own privacy terms apply to their processing.</p>
      </section>

      <section>
        <h2>Visit statistics and cookies</h2>
        <p>Lovable’s visitor analytics records pages visited, referring sources, country, browser, operating system, device type, time on site, page speed, errors, and clicks on buttons and links. It uses no cookies, stores nothing on the visitor’s device, does not keep visitors’ IP addresses and does not identify visitors. The visit id is temporary and is not saved. Detailed analytics are kept for 90 days; daily summaries are kept for one year.</p>
        <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
        <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn’t identify you.</p>
        <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
      </section>

      <section>
        <h2>Retention and your choices</h2>
        <p>Account, prompt, support, contact and payment records are kept as needed to provide the service, maintain your account and records, and handle support or payment issues. The retention periods for visit analytics are stated above. You can ask the project owner about access, correction or deletion of information through the <Link to="/contact" className="underline underline-offset-4 hover:text-foreground">contact page</Link>. Some records may need to be retained to operate the service or address a legal or payment obligation.</p>
        <p>You can stop using the service and sign out of your account. AI and payment providers may process information under their own terms and retention practices.</p>
      </section>

      <section>
        <h2>Keeping information safe</h2>
        <p>Access to saved work is tied to your account, and the service applies account-based access controls. Use a strong password, protect your sign-in method and contact us if you believe someone accessed your account without permission.</p>
      </section>

      <p className="text-xs text-muted-foreground">Lovable collects visitor analytics data for us. <a href="https://lovable.dev/privacy" className="underline underline-offset-4 hover:text-foreground">Lovable’s privacy policy</a> explains how it handles that data.</p>
      <p className="text-xs text-muted-foreground">Privacy rules differ by country; please check with someone familiar with the rules that apply where your visitors are.</p>
    </PublicPage>
  );
}

function PublicPage({ title, intro, updated, children }: { title: string; intro: string; updated: string; children: React.ReactNode }) {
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
          <p className="text-sm font-medium text-primary">Rebel Prompt AI · Updated {updated}</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 text-muted-foreground">{intro}</p>
        </div>
        <div className="legal-copy divide-y divide-border">
          {children}
        </div>
        <div className="mt-8 flex flex-wrap gap-4 text-sm">
          <Link to="/contact" className="text-primary hover:underline">Contact us</Link>
          <Link to="/terms" className="text-muted-foreground hover:text-foreground">Terms of Service</Link>
          <Link to="/" className="text-muted-foreground hover:text-foreground">Back to home</Link>
        </div>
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