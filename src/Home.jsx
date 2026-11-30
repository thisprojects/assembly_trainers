const ACCENTS = {
  emerald: 'hover:border-emerald-400 focus-visible:border-emerald-400 text-emerald-400',
  lime: 'hover:border-lime-400 focus-visible:border-lime-400 text-lime-400',
  sky: 'hover:border-sky-400 focus-visible:border-sky-400 text-sky-400',
}

export default function Home({ trainers }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl flex-col justify-center px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">Assembly Trainers</h1>
      <p className="mt-2 text-slate-400">Pick a processor and start writing assembly in your browser.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {trainers.map((t) => (
          <li key={t.id}>
            <a
              href={`#/${t.id}`}
              className={`group block h-full rounded-xl border border-slate-700 bg-slate-800/60 p-6 outline-none transition hover:bg-slate-800 focus-visible:bg-slate-800 ${ACCENTS[t.accent]}`}
            >
              <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-xs">{t.chip}</span>
              <h2 className="mt-4 text-xl font-semibold text-slate-100">{t.title}</h2>
              <p className="mt-2 text-sm text-slate-300">{t.blurb}</p>
              <span className="mt-4 inline-block text-sm font-semibold">Open →</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
