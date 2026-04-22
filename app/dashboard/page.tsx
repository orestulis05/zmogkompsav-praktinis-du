import { FocusPlanner } from "@/components/focus-planner";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-base-300 bg-base-100 p-6">
        <h1 className="text-3xl font-bold">GT3 pasiūlymas</h1>
        <p className="mt-2 text-base-content/70">
          Kažkuris(-ie) modeliai domina? Pabandyk šį automatinį personalizuotų pasiūlymų generatorių.
        </p>
      </section>

      <FocusPlanner />
    </div>
  );
}
