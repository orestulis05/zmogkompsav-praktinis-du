import { delay } from "@/lib/delay";

type DemoRequestBody = {
  name?: string;
  email?: string;
  module?: string;
  goal?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as DemoRequestBody;
  await delay(1400);

  if (!body.name?.trim() || !body.email?.trim() || !body.goal?.trim()) {
    return Response.json(
      {
        message:
          "Užpildykite vardą, el. paštą ir trumpą komentarą apie norimą GT3 modelį.",
      },
      { status: 400 },
    );
  }

  return Response.json({
    status: "ok",
    message: `Ačiū, ${body.name}. Test drive užklausa modeliui "${body.module ?? "GT3 Vault"}" rezervuota.`,
    nextStep: "Pardavimo komanda su jumis susisieks netrukus.",
  });
}
