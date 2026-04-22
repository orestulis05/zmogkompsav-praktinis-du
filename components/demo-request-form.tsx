"use client";

import { FormEvent, useState } from "react";

type DemoRequestFormProps = {
  compact?: boolean;
  defaultModule?: string;
};

type DemoResponse = {
  message: string;
  nextStep?: string;
};

export function DemoRequestForm({
  compact = false,
  defaultModule = "Porsche 911 GT3 RS",
}: DemoRequestFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<DemoResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    setLoading(true);
    setError("");
    setSuccess(null);

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      module: String(formData.get("module") ?? defaultModule),
      goal: String(formData.get("goal") ?? ""),
    };

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as DemoResponse;

      if (!response.ok) {
        throw new Error(data.message);
      }

      setSuccess(data);
      form.reset();
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : "Įvyko klaida.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-lg border border-base-300 bg-base-100 p-6">
      <h2 className="text-2xl font-semibold">
        {compact ? "Užklausa dėl modelio" : "Test drive rezervacija"}
      </h2>
      <p className="mt-2 text-base-content/70">
        Užpildyk formą ir mes susisieksime.
      </p>

      <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          className="input input-bordered w-full"
          placeholder="Vardas"
        />
        <input
          name="email"
          type="email"
          className="input input-bordered w-full"
          placeholder="El. paštas"
        />
        <input
          name="module"
          type="text"
          defaultValue={defaultModule}
          className="input input-bordered w-full"
          placeholder="Modelis"
        />
        <textarea
          name="goal"
          className="textarea textarea-bordered min-h-28 w-full"
          placeholder="Komentaras"
        />

        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading ? "Siunčiama..." : "Siųsti užklausą"}
        </button>
      </form>

      {error ? <p className="mt-4 text-error">{error}</p> : null}

      {success ? (
        <div className="mt-4 rounded-lg bg-success p-4 text-success-content">
          <p>{success.message}</p>
          {success.nextStep ? <p className="text-sm">{success.nextStep}</p> : null}
        </div>
      ) : null}
    </section>
  );
}
