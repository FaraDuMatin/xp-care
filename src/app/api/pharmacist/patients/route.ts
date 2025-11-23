import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { calculateStats } from "@/lib/classSystem";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    // Verify user is a pharmacist
    if (session.user.role !== "PHARMACIST") {
      return NextResponse.json(
        { error: "Accès réservé aux pharmaciens" },
        { status: 403 }
      );
    }

    // Get pharmacist profile
    const pharmacistProfile = await prisma.pharmacistProfile.findUnique({
      where: { userId: session.user.id },
      include: {
        patients: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
            progress: true,
          },
        },
      },
    });

    if (!pharmacistProfile) {
      return NextResponse.json({ patients: [], stats: { totalPatients: 0, avgConstance: 0, totalXP: 0 } });
    }

    // Calculate stats for each patient
    const patients = pharmacistProfile.patients.map((patient) => {
      const stats = calculateStats(patient.progress);
      return {
        id: patient.userId,
        name: patient.user.name,
        email: patient.user.email,
        level: stats.level,
        constance: stats.constance,
        points: stats.points,
        daysTracked: stats.daysTracked,
      };
    });

    const stats = {
      totalPatients: patients.length,
      avgConstance: patients.length > 0
        ? Math.round(
            patients.reduce((sum, p) => sum + p.constance, 0) / patients.length
          )
        : 0,
      totalXP: patients.reduce((sum, p) => sum + p.points, 0),
    };

    return NextResponse.json({ patients, stats });
  } catch (error) {
    console.error("Erreur GET /api/pharmacist/patients:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
