import { NextRequest } from "next/server";
import { prisma } from "@slipx/database";
import { getSessionUser, unauthorized, badRequest, success } from "@/lib/utils";
import { calculateSafeResumePoint } from "@slipx/config";

export async function GET(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const { searchParams } = new URL(req.url);
  const platform = searchParams.get("platform");
  const status = searchParams.get("status");
  const limit = parseInt(searchParams.get("limit") || "20");
  const offset = parseInt(searchParams.get("offset") || "0");

  const where: Record<string, unknown> = { userId: user.id };
  if (platform) where.platform = platform;
  if (status) where.status = status;

  const [sessions, total] = await Promise.all([
    prisma.viewingSession.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: limit,
      skip: offset,
      include: { device: true },
    }),
    prisma.viewingSession.count({ where }),
  ]);

  return success({ sessions, total, limit, offset });
}

export async function POST(req: NextRequest) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  try {
    const body = await req.json();
    const {
      platform,
      contentTitle,
      contentSubtitle,
      season,
      episode,
      contentUrl,
      thumbnailUrl,
      currentTimestamp,
      sourceType,
      deviceId,
    } = body;

    if (!platform || !contentTitle || currentTimestamp === undefined) {
      return badRequest("Champs requis manquants");
    }

    const prefs = await prisma.userPreference.findUnique({
      where: { userId: user.id },
    });
    const rewindSeconds = prefs?.rewindPreference || 30;
    const safeResumeTimestamp = calculateSafeResumePoint(
      currentTimestamp,
      rewindSeconds
    );

    const session = await prisma.viewingSession.create({
      data: {
        userId: user.id,
        deviceId: deviceId || null,
        platform,
        contentTitle,
        contentSubtitle: contentSubtitle || null,
        season: season || null,
        episode: episode || null,
        contentUrl: contentUrl || null,
        thumbnailUrl: thumbnailUrl || null,
        currentTimestamp,
        safeResumeTimestamp,
        rewindApplied: rewindSeconds,
        sourceType: sourceType || "web",
        status: "active",
      },
    });

    return success(session);
  } catch (error) {
    console.error("Create session error:", error);
    return badRequest("Données invalides");
  }
}
