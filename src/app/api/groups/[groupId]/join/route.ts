import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

// POST - Join group
export async function POST(
  request: Request,
  { params }: { params: Promise<{ groupId: string }> }
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { groupId } = await params;

    // Check if group exists
    const group = await prisma.group.findUnique({
      where: { id: groupId },
      include: {
        members: true,
      },
    });

    if (!group) {
      return NextResponse.json(
        { error: "Groupe non trouvé" },
        { status: 404 }
      );
    }

    // Check if already member
    const isMember = group.members.some((m) => m.userId === session.user.id);
    if (isMember) {
      return NextResponse.json(
        { error: "Déjà membre du groupe" },
        { status: 400 }
      );
    }

    // Add member
    await prisma.groupMembership.create({
      data: {
        userId: session.user.id,
        groupId: groupId,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur POST /api/groups/[groupId]/join:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
