"use client";

import { FormEvent, useState } from "react";

type PlannerResponse = {
  message?: string;
  summary?: string;
  plan?: Array<{
    task: string;
    slot: string;
  }>;
};

export function FocusPlanner() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<PlannerResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      tasks: String(formData.get("tasks") ?? ""),
      availableMinutes: Number(formData.get("availableMinutes") ?? 0),
      energy: String(formData.get("energy") ?? "medium"),
    };

    try {
      const response = await fetch("/api/planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as PlannerResponse;

      if (!response.ok) {
        throw new Error(data.message ?? "Nepavyko gauti pasiūlymo.");
      }

      setResult(data);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : "Įvyko klaida.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="rounded-lg border border-base-300 bg-base-100 p-6">
        <h2 className="text-2xl font-semibold">Forma</h2>
        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <textarea
            name="tasks"
            className="textarea textarea-bordered min-h-28 w-full"
            placeholder="Dominantys modeliai"
          />
          <input
            name="availableMinutes"
            type="number"
            min={20}
            step={10}
            defaultValue={450}
            className="input input-bordered w-full"
            placeholder="Biudžetas tūkst. EUR"
          />
          <select
            name="energy"
            defaultValue="medium"
            className="select select-bordered w-full"
          >
            <option value="low">Kasdieniniam naudojimui</option>
            <option value="medium">Mišrus</option>
            <option value="high">Trasai</option>
          </select>

          <button type="submit" className="btn btn-accent w-full" disabled={loading}>
            {loading ? "Skaičiuojama..." : "Gauti pasiūlymą"}
          </button>
        </form>
      </section>

      <section className="rounded-lg border border-base-300 bg-base-100 p-6">
        <h2 className="text-2xl font-semibold">Atsakymas</h2>

        {loading ? <p className="mt-4">Kraunama...</p> : null}
        {error ? <p className="mt-4 text-error">{error}</p> : null}

        {!loading && !error && result ? (
          <div className="mt-4 space-y-4">
            <p>{result.summary}</p>
            {result.plan?.map((item) => (
              <div key={item.slot} className="rounded-lg border border-base-300 p-4">
                <p className="font-semibold">{item.task}</p>
                <p className="text-sm text-base-content/70">{item.slot}</p>
              </div>
            ))}
          </div>
        ) : null}

        {!loading && !error && !result ? (
          <p className="mt-4 text-base-content/70">
            Čia bus parodytas pasiūlymas.
          </p>
        ) : null}
      </section>
    </div>
  );
}
