import { NextRequest } from "next/server";
import { prisma } from "@slipx/database";
import { getSessionUser, unauthorized, success } from "@/lib/utils";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  let prefs = await prisma.userPreference.findUnique({
    where: { userId: user.id },
  });

  if (!prefs) {
    prefs = await prisma.userPreference.create({
      data: { userId: user.id },
    });
  }

  return success(prefs);
}

export async function PATCH(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const body = await req.json();

  const prefs = await prisma.userPreference.upsert({
    where: { userId: user.id },
    update: body,
    create: {
      userId: user.id,
      ...body,
    },
  });

  return success(prefs);
}
