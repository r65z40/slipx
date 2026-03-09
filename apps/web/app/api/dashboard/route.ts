import { prisma } from "@slipx/database";
import { getSessionUser, unauthorized, success } from "@/lib/utils";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const [lastSession, sessionsThisWeek, allSessions, recentSessions] =
    await Promise.all([
      prisma.viewingSession.findFirst({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
      }),
      prisma.viewingSession.count({
        where: {
          userId: user.id,
          createdAt: { gte: weekAgo },
        },
      }),
      prisma.viewingSession.findMany({
        where: { userId: user.id },
        select: { rewindApplied: true, platform: true },
      }),
      prisma.viewingSession.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { device: true },
      }),
    ]);

  const totalTimeSaved = allSessions.reduce(
    (acc, s) => acc + s.rewindApplied,
    0
  );

  const recentPlatforms = [
    ...new Set(allSessions.map((s) => s.platform)),
  ].slice(0, 5);

  return success({
    lastSession,
    sessionsThisWeek,
    totalTimeSaved,
    recentPlatforms,
    recentSessions,
  });
}
