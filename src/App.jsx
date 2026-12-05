function App() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6">

      <div className="max-w-xl w-full rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center shadow-2xl">

        <div className="mb-6 inline-flex rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
          GEC Buxar
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Welcome to <span className="text-campus-primary">CampusOS</span>
        </h1>

        <p className="mt-5 text-slate-400 leading-relaxed">
          One Campus. One Platform. Everything Connected.
          <br />
          Your college experience, digitally connected.
        </p>

        <button className="mt-8 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500">
          Explore CampusOS
        </button>

        <p className="mt-8 text-xs text-slate-500">
          Initial Development • Version 0.1.0
        </p>

      </div>

    </main>
  )
}

export default App