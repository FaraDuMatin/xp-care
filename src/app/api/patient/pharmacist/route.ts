import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

// GET - Get current pharmacist link
export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const patientProfile = await prisma.patientProfile.findUnique({
      where: { userId: session.user.id },
      include: {
        pharmacist: {
          include: {
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!patientProfile?.pharmacist) {
      return NextResponse.json({ linked: false, pharmacist: null });
    }

    return NextResponse.json({
      linked: true,
      pharmacist: {
        id: patientProfile.pharmacist.id,
        name: patientProfile.pharmacist.user.name,
        email: patientProfile.pharmacist.user.email,
      },
    });
  } catch (error) {
    console.error("Erreur GET /api/patient/pharmacist:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// POST - Link to a pharmacist by email
export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const { pharmacistEmail } = await request.json();

    if (!pharmacistEmail) {
      return NextResponse.json(
        { error: "Email du pharmacien requis" },
        { status: 400 }
      );
    }

    // Find pharmacist by email
    const pharmacist = await prisma.user.findUnique({
      where: { email: pharmacistEmail },
      include: {
        pharmacistProfile: true,
      },
    });

    if (!pharmacist || pharmacist.role !== "PHARMACIST") {
      return NextResponse.json(
        { error: "Pharmacien non trouvé" },
        { status: 404 }
      );
    }

    // Update patient profile with pharmacist link
    await prisma.patientProfile.update({
      where: { userId: session.user.id },
      data: {
        pharmacistId: pharmacist.pharmacistProfile?.id,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur POST /api/patient/pharmacist:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// DELETE - Unlink from pharmacist
export async function DELETE() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    await prisma.patientProfile.update({
      where: { userId: session.user.id },
      data: {
        pharmacistId: null,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erreur DELETE /api/patient/pharmacist:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
