import Link from "next/link";
import { notFound } from "next/navigation";
import { DemoRequestForm } from "@/components/demo-request-form";
import { getModuleBySlug } from "@/lib/mock-data";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const moduleItem = getModuleBySlug(slug);

  if (!moduleItem) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link href="/products" className="btn btn-link px-0">
        ← Grįžti į katalogą
      </Link>

      <section className="rounded-lg border border-base-300 bg-base-100 p-6">
        <h1 className="text-3xl font-bold">{moduleItem.name}</h1>
        <p className="mt-3 text-base-content/70">{moduleItem.longDescription}</p>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {moduleItem.highlights.map((highlight) => (
            <div key={highlight.label} className="rounded-lg border border-base-300 p-4">
              <p className="text-sm text-base-content/60">{highlight.label}</p>
              <p className="mt-1 text-xl font-semibold">{highlight.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-base-300 bg-base-100 p-6">
        <h2 className="text-2xl font-semibold">Pagrindiniai aspektai</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base-content/80">
          {moduleItem.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </section>

      <DemoRequestForm compact defaultModule={moduleItem.name} />
    </div>
  );
}
