import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { calculateStats } from "@/lib/classSystem";

export async function GET() {
  try {
    // Vérifier la session
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    // Trouver le profil patient
    const patientProfile = await prisma.patientProfile.findUnique({
      where: { userId: session.user.id },
      include: {
        progress: {
          orderBy: { date: "desc" },
          take: 100, // Limiter pour performance
        },
      },
    });

    if (!patientProfile) {
      // Pas encore de progression
      return NextResponse.json({
        constance: 0,
        points: 0,
        daysTracked: 0,
        level: 1,
        xpForNextLevel: 100,
        currentLevelXP: 0,
      });
    }

    // Calculer les stats
    const stats = calculateStats(patientProfile.progress);

    return NextResponse.json(stats);
  } catch (error) {
    console.error("Erreur GET /api/progress/stats:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
