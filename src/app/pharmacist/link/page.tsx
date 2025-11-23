"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, UserPlus, UserMinus, CheckCircle } from "lucide-react";

interface PharmacistInfo {
  id: string;
  name: string;
  email: string;
}

export default function PharmacistLinkPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [linked, setLinked] = useState(false);
  const [pharmacist, setPharmacist] = useState<PharmacistInfo | null>(null);
  const [pharmacistEmail, setPharmacistEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/auth/signin");
    }
  }, [session, isPending, router]);

  useEffect(() => {
    if (session) {
      checkLink();
    }
  }, [session]);

  const checkLink = async () => {
    try {
      const res = await fetch("/api/patient/pharmacist");
      if (res.ok) {
        const data = await res.json();
        setLinked(data.linked);
        setPharmacist(data.pharmacist);
      }
    } catch (error) {
      console.error("Erreur vérification lien:", error);
    }
  };

  const linkPharmacist = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const res = await fetch("/api/patient/pharmacist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pharmacistEmail }),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess("Pharmacien lié avec succès !");
        setPharmacistEmail("");
        await checkLink();
      } else {
        setError(data.error || "Erreur lors de la liaison");
      }
    } catch (error) {
      setError("Erreur serveur");
    } finally {
      setLoading(false);
    }
  };

  const unlinkPharmacist = async () => {
    if (!confirm("Voulez-vous retirer l'accès à votre pharmacien ?")) return;

    setLoading(true);
    try {
      const res = await fetch("/api/patient/pharmacist", {
        method: "DELETE",
      });

      if (res.ok) {
        setSuccess("Lien retiré avec succès");
        await checkLink();
      }
    } catch (error) {
      setError("Erreur lors du retrait");
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mon Pharmacien</h1>
              <p className="text-sm text-gray-600">Gérez l'accès à vos données</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        {linked && pharmacist ? (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <h2 className="text-xl font-bold text-gray-900">Pharmacien lié</h2>
                <p className="text-sm text-gray-600">Votre pharmacien peut suivre vos progrès</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600 mb-1">Nom</p>
              <p className="font-semibold text-gray-900">{pharmacist.name}</p>
              <p className="text-sm text-gray-600 mt-3 mb-1">Email</p>
              <p className="font-semibold text-gray-900">{pharmacist.email}</p>
            </div>

            <button
              onClick={unlinkPharmacist}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50"
            >
              <UserMinus className="w-4 h-4" />
              Retirer l'accès
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Lier un pharmacien
            </h2>
            <p className="text-gray-600 mb-6">
              Entrez l'email de votre pharmacien pour lui autoriser l'accès à vos statistiques
            </p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm">
                {success}
              </div>
            )}

            <form onSubmit={linkPharmacist} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email du pharmacien
                </label>
                <input
                  id="email"
                  type="email"
                  value={pharmacistEmail}
                  onChange={(e) => setPharmacistEmail(e.target.value)}
                  placeholder="pharmacien@exemple.com"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-gray-900 placeholder:text-gray-400"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                <UserPlus className="w-4 h-4" />
                {loading ? "Liaison en cours..." : "Lier le pharmacien"}
              </button>
            </form>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>💡 Conseil :</strong> Demandez l'email que votre pharmacien utilise pour son compte XP Care
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
