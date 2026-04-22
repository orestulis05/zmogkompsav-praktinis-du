import { delay } from "@/lib/delay";
import { getModuleBySlug } from "@/lib/mock-data";

export async function GET(
  _request: Request,
  context: RouteContext<"/api/modules/[slug]">,
) {
  const { slug } = await context.params;
  await delay(900);

  const moduleItem = getModuleBySlug(slug);

  if (!moduleItem) {
    return Response.json({ message: "Modulis nerastas." }, { status: 404 });
  }

  return Response.json(moduleItem);
}
