import Image from "next/image";

export default function Home() {
  const modules = [
    "Problem & Requirements",
    "Architecture & Design",
    "AI Code Generation",
    "Testing & Simulation",
    "Human Evaluation",
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-10">
      <section className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-slate-900">
          ADHEE Platform
        </h1>

        <p className="mt-4 max-w-3xl text-lg text-slate-600">
          Architecture & Design-Centric Human–AI Engineering Education Platform.
          Engineers lead architecture and design decisions while AI supports
          coding, testing, simulation, and evaluation.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-5">
          {modules.map((module, index) => (
            <div
              key={module}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
                {index + 1}
              </div>
              <h2 className="font-semibold text-slate-900">{module}</h2>
            </div>
          ))}
        </div>

        <section className="mt-12 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-900">
            Smart Agriculture Demonstration Case
          </h2>
          <p className="mt-3 text-slate-600">
            This first case will demonstrate how ADHEE transforms requirements
            into architecture decisions, design decisions, AI-generated code,
            simulation, testing, and human evaluation.
          </p>
        </section>
      </section>
      <a
  href="/requirements"
  className="mt-6 inline-block rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white"
>
  Start Requirement Analysis
</a>
    </main>
  );
}