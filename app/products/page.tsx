import { CatalogExplorer } from "@/components/catalog-explorer";

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-base-300 bg-base-100 p-6">
        <h1 className="text-3xl font-bold">GT3 katalogas</h1>
        <p className="mt-2 text-base-content/70">
          Pilnas mūsų turimų modelių sąrašas
        </p>
      </div>

      <CatalogExplorer />
    </div>
  );
}
