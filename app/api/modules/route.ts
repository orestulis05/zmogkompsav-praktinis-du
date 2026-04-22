import { delay } from "@/lib/delay";
import { moduleCards } from "@/lib/mock-data";

export async function GET() {
  await delay(1200);

  return Response.json({
    updatedAt: new Date().toISOString(),
    items: moduleCards,
  });
}
