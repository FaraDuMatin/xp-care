import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { role } = await req.json();

    if (!role || (role !== "PATIENT" && role !== "PHARMACIST")) {
      return NextResponse.json({ error: "Role invalide" }, { status: 400 });
    }

    // Mettre à jour le role dans la table User
    await prisma.user.update({
      where: { id: session.user.id },
      data: { role },
    });

    // Créer le profil correspondant
    if (role === "PATIENT") {
      await prisma.patientProfile.upsert({
        where: { userId: session.user.id },
        create: { userId: session.user.id },
        update: {},
      });
    } else {
      await prisma.pharmacistProfile.upsert({
        where: { userId: session.user.id },
        create: { userId: session.user.id },
        update: {},
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur update role:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
