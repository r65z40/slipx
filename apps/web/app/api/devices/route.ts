import { NextRequest } from "next/server";
import { prisma } from "@slipx/database";
import { getSessionUser, unauthorized, success, badRequest } from "@/lib/utils";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const devices = await prisma.device.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return success(devices);
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const { name, type } = await req.json();

  if (!name || !type) {
    return badRequest("Nom et type requis");
  }

  const device = await prisma.device.create({
    data: {
      userId: user.id,
      name,
      type,
      lastSyncedAt: new Date(),
    },
  });

  return success(device);
}
