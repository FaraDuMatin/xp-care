"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending && session) {
      // Rediriger vers le dashboard approprié selon le rôle
      const role = (session.user as any).role;
      if (role === "PHARMACIST") {
        router.push("/dashboard/pharmacist");
      } else {
        router.push("/dashboard/patient");
      }
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            XP Care
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Votre compagnon pour la gestion des maladies chroniques
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-4">🎮 Gamification</h2>
              <p className="text-gray-600">
                Évoluez à travers différentes classes et niveaux en restant constant dans votre suivi
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-4">👥 Groupes sociaux</h2>
              <p className="text-gray-600">
                Partagez vos progrès avec vos amis et motivez-vous mutuellement
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-4">💊 Suivi pharmacien</h2>
              <p className="text-gray-600">
                Permettez à votre pharmacien de suivre votre progression
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h2 className="text-2xl font-bold mb-4">📱 UX simple</h2>
              <p className="text-gray-600">
                Interface minimaliste à 3 boutons, facile pour tous
              </p>
            </div>
          </div>

          <div className="mt-12 space-y-4">
            <a
              href="/auth/signin"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-xl font-bold hover:bg-blue-700 transition-colors"
            >
              Se connecter
            </a>
            <p className="text-gray-600">
              Pas encore de compte?{" "}
              <a href="/auth/signup" className="text-blue-600 hover:underline font-semibold">
                Créer un compte
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
