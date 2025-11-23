"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Users, Activity, TrendingUp, LogOut } from "lucide-react";
import { StatCard } from "@/_components/StatCard";

interface PatientInfo {
  id: string;
  name: string;
  email: string;
  level: number;
  constance: number;
  points: number;
  daysTracked: number;
}

export default function PharmacistDashboard() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [patients, setPatients] = useState<PatientInfo[]>([]);
  const [stats, setStats] = useState({
    totalPatients: 0,
    avgConstance: 0,
    totalXP: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/auth/signin");
    }
  }, [session, isPending, router]);

  useEffect(() => {
    if (session) {
      loadDashboard();
    }
  }, [session]);

  const loadDashboard = async () => {
    try {
      const res = await fetch("/api/pharmacist/patients");
      if (res.ok) {
        const data = await res.json();
        setPatients(data.patients);
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Erreur chargement dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-purple-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">XP Care - Pharmacien</h1>
            <p className="text-sm text-gray-600">Bonjour, {session?.user?.name}</p>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Déconnexion</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <StatCard
            title="Patients suivis"
            value={stats.totalPatients}
            icon={<Users className="w-8 h-8" />}
          />
          <StatCard
            title="Constance moyenne"
            value={`${stats.avgConstance}%`}
            icon={<TrendingUp className="w-8 h-8" />}
          />
          <StatCard
            title="XP Total"
            value={stats.totalXP}
            icon={<Activity className="w-8 h-8" />}
          />
        </div>

        {/* Patients List */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes Patients</h2>

          {patients.length === 0 ? (
            <div className="text-center py-12">
              <Users className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Aucun patient pour le moment
              </h3>
              <p className="text-gray-600">
                Les patients pourront vous autoriser à suivre leur progression
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg">
                      {patient.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                      <p className="text-sm text-gray-600">{patient.email}</p>
                    </div>
                  </div>

                  <div className="flex gap-6 text-sm">
                    <div className="text-center">
                      <div className="font-bold text-gray-900">Niv. {patient.level}</div>
                      <div className="text-xs text-gray-600">Niveau</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-gray-900">{patient.constance}%</div>
                      <div className="text-xs text-gray-600">Constance</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-gray-900">{patient.points}</div>
                      <div className="text-xs text-gray-600">Points XP</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-gray-900">{patient.daysTracked}</div>
                      <div className="text-xs text-gray-600">Jours</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info Card */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-bold text-blue-900 mb-2">💡 Comment ça marche ?</h3>
          <p className="text-sm text-blue-800">
            Les patients peuvent vous autoriser à suivre leur progression depuis leur dashboard.
            Vous pourrez voir leurs statistiques et les encourager dans leur traitement.
          </p>
        </div>
      </main>
    </div>
  );
}
