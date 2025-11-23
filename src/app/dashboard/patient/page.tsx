"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChoiceButton } from "@/_components/ChoiceButton";
import { StatCard } from "@/_components/StatCard";
import { Trophy, Calendar, Target, LogOut } from "lucide-react";

interface PlayerStats {
  constance: number;
  points: number;
  daysTracked: number;
  level: number;
  xpForNextLevel: number;
  currentLevelXP: number;
}

export default function PatientDashboard() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<PlayerStats>({
    constance: 0,
    points: 0,
    daysTracked: 0,
    level: 1,
    xpForNextLevel: 100,
    currentLevelXP: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/auth/signin");
    }
  }, [session, isPending, router]);

  useEffect(() => {
    if (session) {
      loadStats();
    }
  }, [session]);

  const loadStats = async () => {
    try {
      const res = await fetch("/api/progress/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Erreur chargement stats:", error);
    }
  };

  const handleChoice = async (value: number) => {
    setLoading(true);
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ choiceValue: value }),
      });

      if (res.ok) {
        await loadStats();
      }
    } catch (error) {
      console.error("Erreur enregistrement:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">XP Care</h1>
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

      <div className="flex flex-1">
        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 max-w-4xl flex-1">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              title="Niveau"
              value={stats.level}
              icon={<Trophy className="w-8 h-8" />}
            />
            <StatCard
              title="Constance"
              value={`${stats.constance}%`}
              icon={<Target className="w-8 h-8" />}
            />
            <StatCard
              title="Points XP"
              value={stats.points}
              icon={<Trophy className="w-8 h-8" />}
            />
            <StatCard
              title="Jours suivis"
              value={stats.daysTracked}
              icon={<Calendar className="w-8 h-8" />}
            />
          </div>

        {/* Daily Tracking */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
            Comment vous sentez-vous aujourd'hui ?
          </h2>
          <p className="text-gray-600 mb-8 text-center">
            Suivez votre progression quotidienne
          </p>

          <div className="space-y-4">
            <ChoiceButton
              variant="primary"
              onClick={() => handleChoice(3)}
              disabled={loading}
            >
              😊 Très bien - J'ai pris mes médicaments
            </ChoiceButton>

            <ChoiceButton
              variant="secondary"
              onClick={() => handleChoice(2)}
              disabled={loading}
            >
              😐 Moyen - J'ai partiellement suivi
            </ChoiceButton>

            <ChoiceButton
              variant="tertiary"
              onClick={() => handleChoice(1)}
              disabled={loading}
            >
              😔 Difficile - Je n'ai pas pu suivre
            </ChoiceButton>
          </div>

          {loading && (
            <p className="text-center text-gray-600 mt-4 animate-pulse">
              Enregistrement...
            </p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => router.push("/groups")}
            className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-lg transition text-left"
          >
            <h3 className="font-bold text-lg mb-2">👥 Mes Groupes</h3>
            <p className="text-sm text-gray-600">
              Partagez votre progression avec vos amis
            </p>
          </button>

          <button
            onClick={() => router.push("/pharmacist/link")}
            className="bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-lg transition text-left"
          >
            <h3 className="font-bold text-lg mb-2">💊 Mon Pharmacien</h3>
            <p className="text-sm text-gray-600">
              Autorisez votre pharmacien à suivre vos progrès
            </p>
          </button>
        </div>
      </main>

      {/* Sidebar - Level Progress */}
      <aside className="hidden lg:flex border-l border-gray-200 shadow-lg w-64 flex-col items-center py-8 px-6">
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Niveau {stats.level}</h3>
          <p className="text-xs text-gray-600">
            {((stats.currentLevelXP / stats.xpForNextLevel) * 100).toFixed(0)} %
          </p>
        </div>
        
        <div className="relative w-10 h-96 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="absolute bottom-0 w-full bg-linear-to-t from-green-600 to-green-300 rounded-full transition-all duration-500"
            style={{
              height: `${(stats.currentLevelXP / stats.xpForNextLevel) * 100}%`,
            }}
          />
        </div>
        
        <p className="text-xs text-gray-500 mt-6 text-center leading-relaxed">
          Encore <span className="font-semibold text-gray-700">{stats.xpForNextLevel - stats.currentLevelXP} XP</span><br />
          pour atteindre<br />
          le <span className="font-semibold text-gray-700">niveau {stats.level + 1}</span>
        </p>
      </aside>
    </div>
    </div>
  );
}
