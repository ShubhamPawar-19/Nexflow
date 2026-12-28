import {
  ArrowRight,
  Bot,
  Check,
  Clock3,
  GitBranch,
  Mail,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const integrations = [
  { name: "Gmail", logo: "/logos/gmail.svg", invertDark: false },
  { name: "WhatsApp", logo: "/logos/whatsapp.svg", invertDark: false },
  { name: "Slack", logo: "/logos/slack.svg", invertDark: false },
  { name: "Discord", logo: "/logos/discord.svg", invertDark: false },
  { name: "Google Forms", logo: "/logos/googleform.svg", invertDark: false },
  { name: "Stripe", logo: "/logos/stripe.svg", invertDark: false },
  { name: "OpenAI", logo: "/logos/openai.svg", invertDark: true },
  { name: "Gemini", logo: "/logos/gemini.svg", invertDark: false },
  { name: "Anthropic", logo: "/logos/anthropic.svg", invertDark: false },
  { name: "Webhooks", logo: "/logos/webhook.svg", invertDark: true },
];

const steps = [
  {
    number: "01",
    title: "Choose a trigger",
    description:
      "Start with an event such as a new email, WhatsApp message, form submission, webhook, or payment.",
    icon: Zap,
  },
  {
    number: "02",
    title: "Add your logic",
    description:
      "Process data with AI models, make HTTP requests, and branch with If / Else conditions.",
    icon: GitBranch,
  },
  {
    number: "03",
    title: "Automate actions",
    description:
      "Send messages, emails, and notifications across the tools your team already uses.",
    icon: Workflow,
  },
];

const features = [
  {
    icon: Workflow,
    title: "Visual workflow builder",
    description:
      "Connect triggers, actions, and conditional branches on an interactive canvas with zero boilerplate.",
  },
  {
    icon: Bot,
    title: "AI-powered steps",
    description:
      "Use OpenAI, Google Gemini, or Anthropic nodes directly inside workflows to summarize, classify, and draft replies.",
  },
  {
    icon: GitBranch,
    title: "Conditional routing",
    description:
      "Route executions down TRUE and FALSE paths using flexible If / Else rules and workflow variables.",
  },
  {
    icon: Zap,
    title: "Native integrations",
    description:
      "Connect Gmail, WhatsApp, Slack, Discord, Google Forms, Stripe, and custom HTTP webhooks.",
  },
  {
    icon: Clock3,
    title: "Background execution",
    description:
      "Run durable workflows asynchronously in the background with live node status updates in the editor.",
  },
  {
    icon: ShieldCheck,
    title: "Execution monitoring",
    description:
      "Inspect every run's status, timing, output payload, and error details from a single execution log.",
  },
];

const useCases = [
  {
    number: "01",
    title: "Capture and manage leads",
    description:
      "Capture incoming form or WhatsApp inquiries, qualify them with AI, and notify your team automatically.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Automate email workflows",
    description:
      "React to incoming Gmail messages, extract context with AI, and send timely automated responses.",
    icon: Mail,
  },
  {
    number: "03",
    title: "Build AI-powered processes",
    description:
      "Chain AI nodes with HTTP requests and messaging actions to handle repetitive operations end to end.",
    icon: Bot,
  },
];

function WorkflowPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      <div className="overflow-hidden rounded-xl border bg-card shadow-lg">
        {/* Editor top bar */}
        <div className="flex items-center justify-between border-b px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="text-sm font-medium text-foreground">
              Lead automation
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Workflow builder
            </span>
          </div>
          <Badge variant="success" className="gap-1.5">
            <span className="size-1.5 rounded-full bg-success" />
            Active
          </Badge>
        </div>

        {/* Dot canvas */}
        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-muted/40 p-5 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(var(--border)_1.25px,transparent_1.25px)] [background-size:20px_20px]"
          />

          <div className="relative z-10 flex w-full max-w-[400px] flex-col items-center">
            {/* Trigger node */}
            <div className="w-[230px] rounded-lg border bg-card p-3 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-background">
                  <Image
                    src="/logos/whatsapp.svg"
                    alt="WhatsApp"
                    width={18}
                    height={18}
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">
                    WhatsApp Trigger
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    New message received
                  </p>
                </div>
                <span className="ml-auto size-2 shrink-0 rounded-full bg-success" />
              </div>
            </div>

            <div className="h-7 w-px bg-border" />
            <div className="flex size-6 items-center justify-center rounded-full border bg-card text-muted-foreground">
              <ArrowRight className="size-3 rotate-90" />
            </div>
            <div className="h-4 w-px bg-border" />

            {/* AI node */}
            <div className="w-[230px] rounded-lg border border-primary/40 bg-card p-3 shadow-xs ring-2 ring-primary/10">
              <div className="flex items-center gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Bot className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-foreground">
                    AI Qualification
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    Evaluate incoming inquiry
                  </p>
                </div>
                <Sparkles className="ml-auto size-3.5 shrink-0 text-primary" />
              </div>
            </div>

            <div className="h-7 w-px bg-border" />

            {/* Branches */}
            <div className="relative flex w-full justify-center">
              <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-border" />
              <div className="absolute left-1/4 top-0 h-7 w-px bg-border" />
              <div className="absolute right-1/4 top-0 h-7 w-px bg-border" />

              <div className="mt-7 grid w-full grid-cols-2 gap-3">
                <div className="rounded-lg border bg-card p-3 shadow-xs">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-medium text-foreground">
                      Qualified
                    </span>
                    <Badge
                      variant="success"
                      className="px-1.5 py-0 text-[10px]"
                    >
                      TRUE
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                    <Image
                      src="/logos/gmail.svg"
                      alt="Gmail"
                      width={14}
                      height={14}
                    />
                    <span className="truncate">Send email</span>
                  </div>
                </div>

                <div className="rounded-lg border bg-card p-3 shadow-xs">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-medium text-foreground">
                      Follow up
                    </span>
                    <Badge
                      variant="warning"
                      className="px-1.5 py-0 text-[10px]"
                    >
                      FALSE
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                    <Image
                      src="/logos/slack.svg"
                      alt="Slack"
                      width={14}
                      height={14}
                    />
                    <span className="truncate">Notify team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Editor footer */}
        <div className="flex items-center justify-between border-t px-4 py-2.5 sm:px-5">
          <span className="text-xs text-muted-foreground">
            4 nodes &middot; 2 conditional branches
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
            <Check className="size-3.5" />
            Ready to run
          </span>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <BrandLogo size="md" />

          <div className="hidden items-center gap-6 md:flex">
            <Link
              href="#features"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="#integrations"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Integrations
            </Link>
            <Link
              href="#use-cases"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Use cases
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="hidden sm:inline-flex"
            >
              <Link href="/login">Log in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">
                Get started
                <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div className="max-w-xl">
              <Badge
                variant="outline"
                className="mb-6 gap-1.5 border-primary/25 bg-primary/5 px-3 py-1 text-primary"
              >
                <Sparkles className="size-3.5" />
                AI-powered workflow automation
              </Badge>

              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:leading-[1.1]">
                Make your work{" "}
                <span className="text-primary">flow automatically.</span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Connect your apps, automate repetitive tasks, and bring AI into
                your workflows. Build reliable processes on a visual canvas
                without the busywork.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Start building for free
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#how-it-works">
                    <Play className="size-4" />
                    See how it works
                  </Link>
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" />
                  Visual workflow builder
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" />
                  Live execution monitoring
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" />
                  OpenAI, Gemini &amp; Anthropic
                </span>
              </div>
            </div>

            <WorkflowPreview />
          </div>
        </section>

        {/* Integrations */}
        <section
          id="integrations"
          className="border-y bg-muted/35 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Connected workspace
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Bring your tools together
              </h2>
              <p className="mt-2.5 text-sm text-muted-foreground">
                Connect messaging, email, forms, payments, webhooks, and AI
                models in one place.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {integrations.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 rounded-lg border bg-card px-3.5 py-3 shadow-2xs"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted/60">
                    <Image
                      src={item.logo}
                      alt={item.name}
                      width={18}
                      height={18}
                      className={item.invertDark ? "dark:invert" : undefined}
                    />
                  </span>
                  <span className="truncate text-sm font-medium text-foreground">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                How it works
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                From manual work to automated workflows
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Build a workflow once and let NexFlow handle the repetitive
                steps whenever an event occurs.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <Card key={step.number} className="gap-0 p-6 shadow-none">
                    <CardContent className="p-0">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-primary">
                          {step.number}
                        </span>
                        <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="size-4.5" />
                        </span>
                      </div>
                      <h3 className="mt-6 text-base font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="border-y bg-muted/35 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Features
                </p>
                <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Everything you need to automate better
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Practical building blocks to design, run, and debug workflows
                that match how your team actually operates.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card
                    key={feature.title}
                    className="gap-0 p-6 shadow-none transition-colors hover:border-primary/30"
                  >
                    <CardContent className="p-0">
                      <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-4.5" />
                      </span>
                      <h3 className="mt-5 text-base font-semibold text-foreground">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section id="use-cases" className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                Use cases
              </p>
              <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                Put your workflows to work
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Start with everyday operations and expand as your automation
                needs grow.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {useCases.map((item) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={item.number}
                    className="group flex flex-col justify-between gap-0 p-6 shadow-none transition-colors hover:border-primary/30"
                  >
                    <CardContent className="p-0">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-primary">
                          {item.number}
                        </span>
                        <Icon className="size-4.5 text-muted-foreground transition-colors group-hover:text-primary" />
                      </div>
                      <h3 className="mt-6 text-base font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <Link
                        href="/signup"
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                      >
                        Build this workflow
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-2xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-16">
            <div className="mx-auto max-w-xl">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">
                Ready to make work flow?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                Connect your tools, automate repetitive tasks, and monitor every
                execution from a single workspace.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button
                  size="lg"
                  variant="secondary"
                  asChild
                  className="bg-background text-foreground hover:bg-background/90"
                >
                  <Link href="/signup">
                    Get started with NexFlow
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <BrandLogo size="sm" />
            <p className="mt-2 text-xs text-muted-foreground">
              Build smarter. Automate better.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <Link
              href="#features"
              className="transition-colors hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="#integrations"
              className="transition-colors hover:text-foreground"
            >
              Integrations
            </Link>
            <Link
              href="/login"
              className="transition-colors hover:text-foreground"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="transition-colors hover:text-foreground"
            >
              Sign up
            </Link>
          </div>

          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} NexFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
