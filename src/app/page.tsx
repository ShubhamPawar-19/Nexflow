
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronRight,
  Clock3,
  GitBranch,
  Globe,
  Mail,
  MessageCircle,
  Play,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const integrations = [
  { name: "Gmail", icon: Mail, color: "text-red-500", bg: "bg-red-50" },
  { name: "WhatsApp", icon: MessageCircle, color: "text-green-600", bg: "bg-green-50" },
  { name: "Slack", icon: MessageCircle, color: "text-purple-600", bg: "bg-purple-50" },
  { name: "Discord", icon: MessageCircle, color: "text-indigo-600", bg: "bg-indigo-50" },
  { name: "Google Forms", icon: Globe, color: "text-blue-600", bg: "bg-blue-50" },
  { name: "Stripe", icon: Zap, color: "text-violet-600", bg: "bg-violet-50" },
];

const features = [
  {
    icon: Workflow,
    title: "Visual workflow builder",
    description:
      "Connect triggers, actions, and logic in a visual workspace. Build automations without writing boilerplate code.",
  },
  {
    icon: Bot,
    title: "AI-powered workflows",
    description:
      "Bring AI into your workflows to understand messages, generate responses, and handle repetitive tasks.",
  },
  {
    icon: GitBranch,
    title: "Conditional logic",
    description:
      "Build smarter workflows with If/Else conditions that route data based on your business rules.",
  },
  {
    icon: Zap,
    title: "Connect your tools",
    description:
      "Bring your apps and services together so information moves automatically between them.",
  },
  {
    icon: Clock3,
    title: "Background execution",
    description:
      "Let your workflows run in the background while you focus on the work that matters.",
  },
  {
    icon: ShieldCheck,
    title: "Monitor every execution",
    description:
      "Track workflow runs, inspect execution results, and understand what happened at every step.",
  },
];

const useCases = [
  {
    number: "01",
    title: "Capture and manage leads",
    description:
      "Capture incoming inquiries, process lead information, and notify your team automatically.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Automate email workflows",
    description:
      "Connect email events with your business processes and send timely, automated responses.",
    icon: Mail,
  },
  {
    number: "03",
    title: "Build AI-powered processes",
    description:
      "Use AI nodes to process information, generate content, and make your workflows smarter.",
    icon: Bot,
  },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
        <Workflow size={21} strokeWidth={2.4} />
      </span>
      <span className="text-xl font-bold tracking-tight text-zinc-950">
        Nex<span className="text-orange-500">Flow</span>
      </span>
    </Link>
  );
}

function WorkflowPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      <div className="absolute -inset-8 rounded-[40px] bg-orange-200/30 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-900/10">
        <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-zinc-900">
              Lead automation
            </p>
            <p className="mt-0.5 text-xs text-zinc-400">
              Workflow builder
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
            <span className="size-1.5 rounded-full bg-green-500" />
            Active
          </span>
        </div>

        <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden bg-[#FCFBF9] p-5 sm:p-8">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(#d4d4d8 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative z-10 flex w-full max-w-[430px] flex-col items-center">
            <div className="w-[230px] rounded-xl border border-zinc-200 bg-white p-3.5 shadow-md">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-green-50 text-green-600">
                  <MessageCircle size={19} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-900">
                    WhatsApp Trigger
                  </p>
                  <p className="text-[10px] text-zinc-400">
                    New message received
                  </p>
                </div>
                <span className="ml-auto size-2 rounded-full bg-green-500" />
              </div>
            </div>

            <div className="h-9 w-px bg-orange-300" />
            <div className="flex size-7 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-500">
              <ArrowRight size={13} className="rotate-90" />
            </div>
            <div className="h-4 w-px bg-orange-300" />

            <div className="w-[230px] rounded-xl border border-orange-200 bg-white p-3.5 shadow-md shadow-orange-100">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <Bot size={19} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-zinc-900">
                    AI Agent
                  </p>
                  <p className="text-[10px] text-zinc-400">
                    Understand the inquiry
                  </p>
                </div>
                <Sparkles size={14} className="ml-auto text-orange-500" />
              </div>
            </div>

            <div className="h-8 w-px bg-orange-300" />

            <div className="relative flex w-full justify-center">
              <div className="absolute left-1/2 top-0 h-px w-[50%] -translate-x-1/2 bg-orange-300" />
              <div className="absolute left-[25%] top-0 h-8 w-px bg-orange-300" />
              <div className="absolute right-[25%] top-0 h-8 w-px bg-orange-300" />
              <div className="mt-8 flex w-full justify-between gap-3">
                <div className="w-[48%] rounded-xl border border-zinc-200 bg-white p-3 shadow-md">
                  <div className="mb-2 flex items-center gap-2">
                    <GitBranch size={15} className="text-green-600" />
                    <span className="text-[11px] font-semibold text-zinc-800">
                      Lead qualified
                    </span>
                  </div>
                  <div className="rounded-md bg-green-50 px-2 py-1 text-center text-[10px] font-medium text-green-700">
                    TRUE
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Mail size={15} className="text-red-500" />
                    <span className="text-[10px] text-zinc-600">
                      Send email
                    </span>
                  </div>
                </div>

                <div className="w-[48%] rounded-xl border border-zinc-200 bg-white p-3 shadow-md">
                  <div className="mb-2 flex items-center gap-2">
                    <GitBranch size={15} className="text-orange-500" />
                    <span className="text-[11px] font-semibold text-zinc-800">
                      Not qualified
                    </span>
                  </div>
                  <div className="rounded-md bg-orange-50 px-2 py-1 text-center text-[10px] font-medium text-orange-700">
                    FALSE
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <MessageCircle size={15} className="text-green-600" />
                    <span className="text-[10px] text-zinc-600">
                      Follow up
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 rounded-lg border border-zinc-200 bg-white/90 px-3 py-2 text-[10px] text-zinc-500 shadow-sm">
            Built with NexFlow
          </div>
          <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-[10px] text-zinc-500 shadow-sm">
            <Play size={10} className="fill-orange-500 text-orange-500" />
            Workflow preview
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-100 px-5 py-3">
          <span className="text-xs text-zinc-400">
            3 nodes · 2 branches
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-green-600">
            <Check size={13} />
            Ready to run
          </span>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-zinc-950">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-zinc-100 bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo />

          <div className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm text-zinc-600 transition hover:text-orange-600">
              Features
            </Link>
            <Link href="#integrations" className="text-sm text-zinc-600 transition hover:text-orange-600">
              Integrations
            </Link>
            <Link href="#use-cases" className="text-sm text-zinc-600 transition hover:text-orange-600">
              Use cases
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden px-3 py-2 text-sm font-medium text-zinc-700 transition hover:text-orange-600 sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
            >
              Get started
              <ArrowRight size={15} />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-orange-100/60 blur-[120px]" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="max-w-xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-semibold text-orange-700">
              <Sparkles size={14} />
              Workflow automation, powered by AI
              <ChevronRight size={13} />
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-6xl lg:text-[68px]">
              Make your work
              <span className="block text-orange-500">flow automatically.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-zinc-600 sm:text-lg">
              Connect your apps, automate repetitive tasks, and bring AI into
              your business workflows. Build smarter processes without the
              busywork.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-orange-600"
              >
                Start building for free
                <ArrowRight size={17} />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3.5 text-sm font-semibold text-zinc-700 transition hover:border-orange-200 hover:text-orange-600"
              >
                <Play size={15} />
                See how it works
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-orange-500" />
                Visual workflow builder
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={14} className="text-orange-500" />
                AI-powered automation
              </span>
            </div>
          </div>

          <WorkflowPreview />
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="border-y border-zinc-100 bg-[#FFFCF9] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              One connected workspace
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Bring your tools together
            </h2>
            <p className="mt-3 text-sm text-zinc-500">
              Connect the apps you already use and make them work together.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            {integrations.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className="flex min-w-[135px] items-center gap-3 rounded-xl border border-zinc-200/80 bg-white px-4 py-3 shadow-sm"
                >
                  <span className={`flex size-9 items-center justify-center rounded-lg ${item.bg} ${item.color}`}>
                    <Icon size={19} />
                  </span>
                  <span className="text-sm font-semibold text-zinc-700">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Simple by design
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              From manual work to
              <span className="text-orange-500"> automated workflows.</span>
            </h2>
            <p className="mt-4 leading-7 text-zinc-500">
              Build a workflow once. Let NexFlow handle the repetitive steps
              whenever they happen.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Choose a trigger",
                description: "Start with an event, like a new message, form submission, or payment.",
                icon: Zap,
              },
              {
                number: "02",
                title: "Add your logic",
                description: "Process information, use AI, and decide what should happen next.",
                icon: GitBranch,
              },
              {
                number: "03",
                title: "Automate actions",
                description: "Send messages, update systems, and connect your business tools.",
                icon: Workflow,
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative rounded-2xl border border-zinc-200 bg-white p-7 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-orange-500">{step.number}</span>
                    <span className="flex size-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                      <Icon size={21} />
                    </span>
                  </div>
                  <h3 className="mt-8 text-lg font-bold text-zinc-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-500">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-[#FFFCF9] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                Built for smarter work
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Everything you need to
                <span className="text-orange-500"> automate better.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-zinc-500">
              Powerful building blocks to create workflows that fit the way
              your business actually works.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="rounded-2xl border border-zinc-200/80 bg-white p-7 transition hover:border-orange-200 hover:shadow-lg hover:shadow-orange-100/40">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <Icon size={23} />
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-zinc-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section id="use-cases" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              What can you automate?
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
              Put your workflows to work.
            </h2>
            <p className="mt-4 text-sm leading-7 text-zinc-500">
              Start with everyday business processes and build from there.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {useCases.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.number} className="group rounded-2xl border border-zinc-200 bg-white p-7 transition hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-orange-500">{item.number}</span>
                    <Icon size={23} className="text-zinc-400 transition group-hover:text-orange-500" />
                  </div>
                  <h3 className="mt-9 text-xl font-bold text-zinc-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    {item.description}
                  </p>
                  <Link href="/signup" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700">
                    Build this workflow
                    <ArrowRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-orange-500 px-7 py-16 text-center sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-32 size-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-48 -right-16 size-96 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white/15 text-white">
              <Sparkles size={23} />
            </span>
            <h2 className="mt-7 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Ready to make work flow?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-orange-50 sm:text-base">
              Bring your tools together, automate the repetitive work, and
              build workflows that move your business forward.
            </p>
            <Link
              href="/signup"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-orange-600 shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-50"
            >
              Get started with NexFlow
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-100 bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <div>
            <Logo />
            <p className="mt-3 text-xs text-zinc-500">
              Build smarter. Automate better.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-500">
            <Link href="#features" className="transition hover:text-orange-600">Features</Link>
            <Link href="#integrations" className="transition hover:text-orange-600">Integrations</Link>
            <Link href="/login" className="transition hover:text-orange-600">Log in</Link>
            <Link href="/signup" className="transition hover:text-orange-600">Sign up</Link>
          </div>

          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} NexFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
