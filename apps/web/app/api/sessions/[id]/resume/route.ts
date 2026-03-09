import { NextRequest } from "next/server";
import { prisma } from "@slipx/database";
import { getSessionUser, unauthorized, badRequest, success } from "@/lib/utils";

export async function POST(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const session = await prisma.viewingSession.findFirst({
    where: { id: params.id, userId: user.id },
  });

  if (!session) {
    return badRequest("Session non trouvée");
  }

  const updated = await prisma.viewingSession.update({
    where: { id: params.id },
    data: {
      status: "resumed",
    },
  });

  await prisma.playbackEvent.create({
    data: {
      sessionId: params.id,
      eventType: "resumed",
      timestamp: session.safeResumeTimestamp,
    },
  });

  return success(updated);
}
