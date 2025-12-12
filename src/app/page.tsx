import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

function CounterCard() {
  "use client";

  const [count, setCount] = useState(0);

  return (
    <div className="mt-4 rounded-2xl border border-dashed border-border bg-muted/40 p-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">Current count</div>
        <div className="text-3xl font-semibold tabular-nums">{count}</div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          onClick={() => setCount((value) => value + 1)}
        >
          Add one
        </button>
        <button
          type="button"
          className="rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-zinc-50 text-foreground dark:from-black dark:to-zinc-900">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-12 px-6 py-16 md:py-24">
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            Simple Project Starter
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Build something small, fast.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            A clean Next.js 16 template with Tailwind CSS and Kysely ready for
            your TiDB Cloud database. Start with a tiny interactive example and
            expand as you go.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            <span className="rounded-full bg-muted px-3 py-1">
              Tailwind CSS v4
            </span>
            <span className="rounded-full bg-muted px-3 py-1">
              App Router (Server Components first)
            </span>
            <span className="rounded-full bg-muted px-3 py-1">
              Kysely + TiDB Cloud ready
            </span>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="text-lg font-semibold">1</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold">Try the counter</h2>
                <p className="text-sm text-muted-foreground">
                  Click the buttons to confirm client-side interactivity works.
                </p>
              </div>
            </div>
            <CounterCard />
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="text-lg font-semibold">2</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold">Wire up your data</h2>
                <p className="text-sm text-muted-foreground">
                  Point DATABASE_URL to TiDB Cloud and use Kysely for type-safe
                  queries.
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              {[
                "Update schema definitions in src/lib/db/schema.d.ts when you add tables.",
                "Use the provided db instance from @/lib/db for queries.",
                "Run npm run dev to keep hot reloading while you iterate.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 rounded-xl bg-muted/40 p-3"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
