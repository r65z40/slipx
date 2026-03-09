import { NextRequest } from "next/server";
import { prisma } from "@slipx/database";
import { getSessionUser, unauthorized, success } from "@/lib/utils";
import { NextResponse } from "next/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const session = await prisma.viewingSession.findFirst({
    where: { id: params.id, userId: user.id },
    include: { device: true, resumePoints: true, events: true },
  });

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Session non trouvée" },
      { status: 404 }
    );
  }

  return success(session);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  const body = await req.json();

  const session = await prisma.viewingSession.updateMany({
    where: { id: params.id, userId: user.id },
    data: body,
  });

  if (session.count === 0) {
    return NextResponse.json(
      { success: false, error: "Session non trouvée" },
      { status: 404 }
    );
  }

  const updated = await prisma.viewingSession.findUnique({
    where: { id: params.id },
  });

  return success(updated);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getSessionUser();
  if (!user) return unauthorized();

  await prisma.viewingSession.deleteMany({
    where: { id: params.id, userId: user.id },
  });

  return success({ deleted: true });
}
