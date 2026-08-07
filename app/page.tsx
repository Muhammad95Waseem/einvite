import Link from "next/link";
import { ArrowRight, MessageCircle, Shuffle, Smartphone } from "lucide-react";
import { MobilePreview } from "@/components/builder/MobilePreview";
import { demoInvitation } from "@/lib/demo-invitation";
import { BLOCK_REGISTRY, BLOCK_TYPES } from "@/lib/block-registry";

const STEPS = [
  {
    n: "01",
    title: "Choose a template",
    body: "Start from a ready-made set of sections instead of a blank page.",
  },
  {
    n: "02",
    title: "Add & customize",
    body: "Drop in sections and interactive elements, then edit the words that matter.",
  },
  {
    n: "03",
    title: "Preview on mobile",
    body: "Watch it update instantly in a real phone frame as you build.",
  },
  {
    n: "04",
    title: "Share the link",
    body: "Copy one link and send it straight to your WhatsApp groups.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-parchment">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <p className="font-display text-xl italic text-rosewood">Rivaaj</p>
        <Link
          href="/create"
          className="rounded-full border border-rosewood px-5 py-2 font-ui text-xs font-medium uppercase tracking-widest text-rosewood transition-colors hover:bg-rosewood hover:text-white"
        >
          Create Invitation
        </Link>
      </header>

      <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-2 lg:gap-8">
        <div>
          <p className="font-ui text-[11px] uppercase tracking-[0.35em] text-gilt-600">
            Digital invitations, built for WhatsApp
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.08] text-ink sm:text-6xl">
            Invitations worth
            <br />
            <span className="italic text-rosewood">opening twice.</span>
          </h1>
          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-chrome-700">
            Assemble a beautiful, animated invitation from ready-made sections — a hero, your
            event details, a tap-to-open envelope — then preview it as a real phone screen and
            share one link. No design skill, no blank canvas.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/create"
              className="flex items-center gap-2 rounded-full bg-rosewood px-6 py-3 font-ui text-sm font-medium text-white transition-colors hover:bg-rosewood-600"
            >
              Start Building
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="font-body text-xs text-chrome-500">No account needed for this preview.</p>
          </div>

          <dl className="mt-12 grid max-w-sm grid-cols-3 gap-4 border-t border-gilt-300/40 pt-6">
            <div>
              <dt className="font-display text-2xl text-rosewood">13</dt>
              <dd className="font-ui text-[10px] uppercase tracking-wide text-chrome-500">
                Blocks &amp; elements
              </dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-rosewood">5</dt>
              <dd className="font-ui text-[10px] uppercase tracking-wide text-chrome-500">
                Curated fonts
              </dd>
            </div>
            <div>
              <dt className="font-display text-2xl text-rosewood">1</dt>
              <dd className="font-ui text-[10px] uppercase tracking-wide text-chrome-500">
                Link to share
              </dd>
            </div>
          </dl>
        </div>

        <div>
          <MobilePreview invitation={demoInvitation} />
          <p className="mt-2 text-center font-ui text-[11px] text-gilt-600">
            ↑ this envelope really opens — try it
          </p>
        </div>
      </section>

      <section className="border-y border-gilt-300/30 bg-parchment-deep px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 max-w-md font-display text-3xl italic text-ink">
            From template to shared link in five steps.
          </h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.n}>
                <p className="font-display text-3xl text-gilt-600">{step.n}</p>
                <h3 className="mt-3 font-ui text-sm font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-chrome-700">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-md font-display text-3xl italic text-ink">
            Every block you need, none you don&apos;t.
          </h2>
          <div className="flex gap-5 font-body text-xs text-chrome-500">
            <span className="flex items-center gap-1.5">
              <Smartphone className="h-3.5 w-3.5" /> Mobile-first
            </span>
            <span className="flex items-center gap-1.5">
              <Shuffle className="h-3.5 w-3.5" /> Reorder freely
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle className="h-3.5 w-3.5" /> Built for WhatsApp
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {BLOCK_TYPES.map((type) => {
            const def = BLOCK_REGISTRY[type];
            const Icon = def.icon;
            return (
              <div
                key={type}
                className="flex flex-col items-start gap-2.5 rounded-xl border border-gilt-300/30 bg-white/60 p-4"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rosewood-50 text-rosewood">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="font-ui text-xs font-medium text-ink">{def.name}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-rosewood-900 px-6 py-20 text-center">
        <h2 className="font-display text-3xl italic text-gilt-100">Ready to build yours?</h2>
        <p className="mx-auto mt-3 max-w-sm font-body text-sm text-white/75">
          Start from the classic wedding template and make it yours in minutes.
        </p>
        <Link
          href="/create"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gilt px-6 py-3 font-ui text-sm font-medium text-ink transition-colors hover:bg-gilt-300"
        >
          Create Invitation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <footer className="px-6 py-8 text-center font-body text-xs text-chrome-500">
        Rivaaj — a prototype invitation builder.
      </footer>
    </div>
  );
}
