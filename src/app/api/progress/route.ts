import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

export async function POST(req: NextRequest) {
  try {
    // Vérifier la session
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { choiceValue } = await req.json();

    if (!choiceValue || choiceValue < 1 || choiceValue > 3) {
      return NextResponse.json({ error: "Valeur invalide" }, { status: 400 });
    }

    // Trouver ou créer le profil patient
    let patientProfile = await prisma.patientProfile.findUnique({
      where: { userId: session.user.id },
    });

    if (!patientProfile) {
      patientProfile = await prisma.patientProfile.create({
        data: { userId: session.user.id },
      });
    }

    // Enregistrer la progression
    await prisma.progress.create({
      data: {
        patientId: patientProfile.id,
        choiceValue,
        date: new Date(),
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur POST /api/progress:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
