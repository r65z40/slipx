import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import { NextResponse } from "next/server";

export async function getSessionUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;
  return session.user as { id: string; email: string; name: string };
}

export function unauthorized() {
  return NextResponse.json(
    { success: false, error: "Non autorisé" },
    { status: 401 }
  );
}

export function badRequest(message: string) {
  return NextResponse.json(
    { success: false, error: message },
    { status: 400 }
  );
}

export function success<T>(data: T) {
  return NextResponse.json({ success: true, data });
}
