export default function RequirementsPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-10">
      <section className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">
          Requirement Analyzer
        </h1>

        <p className="mt-3 text-slate-600">
          Define the business problem, stakeholders, functional requirements,
          quality attributes, and constraints for an ADHEE case.
        </p>

        <form className="mt-8 space-y-5">
          <input
            className="w-full rounded-xl border p-3"
            placeholder="Project name"
          />

          <textarea
            className="w-full rounded-xl border p-3"
            placeholder="Business problem"
            rows={4}
          />

          <textarea
            className="w-full rounded-xl border p-3"
            placeholder="Stakeholders"
            rows={3}
          />

          <textarea
            className="w-full rounded-xl border p-3"
            placeholder="Functional requirements"
            rows={4}
          />

          <textarea
            className="w-full rounded-xl border p-3"
            placeholder="Quality attributes"
            rows={4}
          />

          <textarea
            className="w-full rounded-xl border p-3"
            placeholder="Constraints"
            rows={4}
          />

          <button
            type="button"
            className="rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white"
          >
            Generate Architecture
          </button>
        </form>
      </section>
    </main>
  );
}