import Link from "next/link";
import { moduleCards } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-base-300 bg-base-100 p-6">
        <h1 className="text-4xl font-bold">GT3 Vault</h1>
        <p className="mt-3 max-w-2xl text-base-content/70">
          Esate GT3 automobilių entuziastas? Išvysk, išsirink savo čia.
          Atverkite katalogą, ten rasite visus mūsų siūlomus modelius.
          Neišsirenkate? Spauskite "Gauti pasiūlymą" ir mes susisieksime.
        </p>
        <div className="mt-4 flex gap-3">
          <Link href="/products" className="btn btn-primary">
            Atidaryti katalogą
          </Link>
          <Link href="/dashboard" className="btn btn-outline">
            Gauti pasiūlymą
          </Link>
        </div>
      </section>

      <section className="rounded-lg border border-base-300 bg-base-100 p-6">
        <h2 className="text-2xl font-semibold">Pavyzdiniai GT3 automobiliai</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {moduleCards.map((item) => (
            <div key={item.slug} className="rounded-lg border border-base-300 p-4">
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="mt-2 text-sm text-base-content/70">{item.shortDescription}</p>
              <p className="mt-2 text-sm">
                <strong>Galia:</strong> {item.metric}
              </p>
              <Link
                href={`/products/${item.slug}`}
                className="btn btn-sm btn-outline mt-3"
              >
                Plačiau
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
