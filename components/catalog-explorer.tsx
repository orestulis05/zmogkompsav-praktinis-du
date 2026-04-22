"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type ModuleCard = {
  slug: string;
  name: string;
  shortDescription: string;
  category: string;
  outcome: string;
  metric: string;
};

const filters = ["Visi", "Track Focus", "Road-Legal", "Collector"] as const;

export function CatalogExplorer() {
  const [items, setItems] = useState<ModuleCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("Visi");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/modules");
        const data = (await response.json()) as { items: ModuleCard[] };

        if (!response.ok) {
          throw new Error("Nepavyko įkelti modelių.");
        }

        if (active) {
          setItems(data.items);
        }
      } catch (caughtError) {
        if (active) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Įvyko klaida.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  const filteredItems = useMemo(() => {
    if (filter === "Visi") {
      return items;
    }

    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  return (
    <div className="rounded-lg border border-base-300 bg-base-100 p-6">
      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            className={`btn btn-sm ${filter === item ? "btn-primary" : "btn-outline"}`}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {loading ? <p>Kraunama...</p> : null}
      {error ? <p className="text-error">{error}</p> : null}

      {!loading && !error ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredItems.map((item) => (
            <div key={item.slug} className="rounded-lg border border-base-300 p-4">
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="mt-1 text-sm text-base-content/70">{item.shortDescription}</p>
              <p className="mt-2 text-sm">
                <strong>Kategorija:</strong> {item.category}
              </p>
              <p className="text-sm">
                <strong>Akcentas:</strong> {item.outcome}
              </p>
              <p className="text-sm">
                <strong>Galia:</strong> {item.metric}
              </p>
              <Link href={`/products/${item.slug}`} className="btn btn-sm btn-outline mt-3">
                Plačiau
              </Link>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
