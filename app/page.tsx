export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-white dark:bg-zinc-950 px-6">
      <main className="flex flex-col items-center gap-8 text-center max-w-xl">
        <div className="flex flex-col items-center gap-2">
          <span className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Klystrr
          </span>
          <span className="text-sm font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            React Test App
          </span>
        </div>

        <div className="h-px w-24 bg-zinc-200 dark:bg-zinc-800" />

        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
            Hello &amp; Welcome
          </h1>
          <p className="text-base leading-7 text-zinc-500 dark:text-zinc-400">
            You&apos;re looking at a fresh Next.js playground built to explore
            and test ideas under the{" "}
            <span className="font-medium text-zinc-700 dark:text-zinc-300">
              Klystrr
            </span>{" "}
            umbrella. Everything here is intentionally minimal — a blank canvas
            ready to build on.
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-900/20 dark:text-green-400 dark:ring-green-500/30">
            Next.js 16
          </span>
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-900/20 dark:text-blue-400 dark:ring-blue-500/30">
            React 19
          </span>
          <span className="inline-flex items-center rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-purple-700 ring-1 ring-inset ring-purple-600/20 dark:bg-purple-900/20 dark:text-purple-400 dark:ring-purple-500/30">
            TypeScript
          </span>
        </div>
      </main>
    </div>
  );
}
