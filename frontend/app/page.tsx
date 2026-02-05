export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-10">
        <div className="rounded-3xl border bg-card p-8 shadow-sm md:p-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Manage tasks. Stay consistent.
            </p>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
              A simple, modern dashboard to manage your tasks.
            </h1>

            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              Create tasks, track progress, and keep everything organized in one
              clean workspace.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="/signup"
                className="inline-flex items-center justify-center rounded-xl bg-foreground px-5 py-3 text-sm font-medium text-background hover:opacity-90"
              >
                Get Started
              </a>
              <a
                href="/login"
                className="inline-flex items-center justify-center rounded-xl border px-5 py-3 text-sm font-medium hover:bg-accent"
              >
                Login
              </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "Fast",
                  desc: "Quick task creation & updates.",
                },
                {
                  title: "Secure",
                  desc: "Protected dashboard with auth.",
                },
                {
                  title: "Clean UI",
                  desc: "Modern layout, mobile friendly.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border bg-background p-4"
                >
                  <p className="text-sm font-medium">{f.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secondary */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border bg-card p-7">
            <h2 className="text-lg font-semibold">What you can do</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>• Add tasks with title + description</li>
              <li>• See all tasks in one place</li>
              <li>• Track status and completion</li>
            </ul>
          </div>

          <div className="rounded-3xl border bg-card p-7">
            <h2 className="text-lg font-semibold">Built for clarity</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Minimal design, strong hierarchy, consistent spacing — looks good
              on every device.
            </p>
            <div className="mt-5 rounded-2xl border bg-background p-4 text-sm text-muted-foreground">
              Tip: Keep tasks short and actionable (e.g. “Deploy backend to
              Render”).
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
