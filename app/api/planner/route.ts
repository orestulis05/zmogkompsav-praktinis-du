import { delay } from "@/lib/delay";

type PlannerBody = {
  tasks?: string;
  availableMinutes?: number;
  energy?: "low" | "medium" | "high";
};

const recommendations = {
  low: "Rinkis lengviau valdomą GT3 variantą ramesniems savaitgalio išvažiavimams, gyvoms apžiūroms ir trumpesnėms trasos sesijoms.",
  medium:
    "Subalansuotas pasirinkimas: derink trasos charakterį su universalesniu naudojimu ir paprastesne kasdiene eksploatacija.",
  high:
    "Orientuokis į maksimalų trasos potencialą, aerodinamiką ir stabdymo stabilumą net jei komforto mažiau.",
} satisfies Record<NonNullable<PlannerBody["energy"]>, string>;

export async function POST(request: Request) {
  const body = (await request.json()) as PlannerBody;
  await delay(1600);

  if (!body.tasks?.trim() || !body.availableMinutes || body.availableMinutes < 20) {
    return Response.json(
      {
        message:
          "Įveskite bent vieną GT3 modelį ir nurodykite bent 20 tūkst. EUR biudžeto.",
      },
      { status: 400 },
    );
  }

  const energy = body.energy ?? "medium";
  const taskList = body.tasks
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 3);

  const slot = Math.max(20, Math.floor(body.availableMinutes / taskList.length));

  return Response.json({
    status: "ok",
    summary: recommendations[energy],
    plan: taskList.map((task, index) => ({
      task,
      slot: `${index + 1}. ${task} - preliminariai ${slot} tūkst. EUR.`,
    })),
  });
}
