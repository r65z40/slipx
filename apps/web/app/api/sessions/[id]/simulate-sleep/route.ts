import { NextRequest } from "next/server";
import { prisma } from "@slipx/database";
import { getSessionUser, unauthorized, badRequest, success } from "@/lib/utils";
import { calculateSafeResumePoint } from "@slipx/config";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const body = await req.json();
  const { currentTimestamp, rewindSeconds } = body;

  if (currentTimestamp === undefined) {
    return badRequest("currentTimestamp requis");
  }

  const session = await prisma.viewingSession.findFirst({
    where: { id: params.id, userId: user.id },
  });

  if (!session) {
    return badRequest("Session non trouvée");
  }

  const prefs = await prisma.userPreference.findUnique({
    where: { userId: user.id },
  });

  const rewind = rewindSeconds ?? prefs?.rewindPreference ?? 30;
  const safeTimestamp = calculateSafeResumePoint(currentTimestamp, rewind);

  const [updatedSession, resumePoint] = await prisma.$transaction([
    prisma.viewingSession.update({
      where: { id: params.id },
      data: {
        currentTimestamp,
        safeResumeTimestamp: safeTimestamp,
        rewindApplied: rewind,
        sleepSimulatedAt: new Date(),
        stoppedAt: new Date(),
        status: "simulated_sleep",
      },
    }),
    prisma.resumePoint.create({
      data: {
        sessionId: params.id,
        timestamp: currentTimestamp,
        safeTimestamp,
        rewindSeconds: rewind,
      },
    }),
    prisma.playbackEvent.create({
      data: {
        sessionId: params.id,
        eventType: "sleep_simulated",
        timestamp: currentTimestamp,
        metadata: { rewindSeconds: rewind, safeTimestamp },
      },
    }),
  ]);

  // Create morning notification
  await prisma.notification.create({
    data: {
      userId: user.id,
      sessionId: params.id,
      title: "Session sauvegardée",
      body: `Vous vous êtes arrêté à ${formatTime(currentTimestamp)} sur "${session.contentTitle}". Reprenez à ${formatTime(safeTimestamp)}.`,
    },
  });

  return success({
    session: updatedSession,
    resumePoint,
    message: "Endormissement simulé. Point de reprise prêt.",
  });
}

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
