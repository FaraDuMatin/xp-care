"use client";

import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowLeft, Trophy, Target, Calendar, Users } from "lucide-react";
import { calculateStats } from "@/lib/classSystem";

interface GroupMember {
  id: string;
  user: {
    id: string;
    name: string;
    email: string;
    patientProfile: {
      progress: { date: Date; choiceValue: number }[];
    } | null;
  };
}

interface Group {
  id: string;
  name: string;
  members: GroupMember[];
}

interface MemberStats {
  userId: string;
  name: string;
  level: number;
  constance: number;
  points: number;
  daysTracked: number;
}

export default function GroupDetailPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [group, setGroup] = useState<Group | null>(null);
  const [memberStats, setMemberStats] = useState<MemberStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [groupId, setGroupId] = useState<string>("");

  useEffect(() => {
    params.then((p) => setGroupId(p.groupId));
  }, [params]);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/auth/signin");
    }
  }, [session, isPending, router]);

  useEffect(() => {
    if (session && groupId) {
      loadGroup();
    }
  }, [session, groupId]);

  const loadGroup = async () => {
    try {
      const res = await fetch(`/api/groups/${groupId}`);
      if (res.ok) {
        const data = await res.json();
        setGroup(data);

        // Calculate stats for each member
        const stats: MemberStats[] = data.members.map((member: GroupMember) => {
          if (member.user.patientProfile?.progress) {
            const memberStats = calculateStats(member.user.patientProfile.progress);
            return {
              userId: member.user.id,
              name: member.user.name,
              level: memberStats.level,
              constance: memberStats.constance,
              points: memberStats.points,
              daysTracked: memberStats.daysTracked,
            };
          }
          return {
            userId: member.user.id,
            name: member.user.name,
            level: 1,
            constance: 0,
            points: 0,
            daysTracked: 0,
          };
        });

        // Sort by points descending
        stats.sort((a, b) => b.points - a.points);
        setMemberStats(stats);
      }
    } catch (error) {
      console.error("Erreur chargement groupe:", error);
    } finally {
      setLoading(false);
    }
  };

  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-xl">Chargement...</div>
      </div>
    );
  }

  if (!group) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Groupe non trouvé
          </h2>
          <button
            onClick={() => router.push("/groups")}
            className="text-blue-600 hover:underline"
          >
            Retour aux groupes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-2">
            <button
              onClick={() => router.push("/groups")}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <Users className="w-6 h-6 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">{group.name}</h1>
          </div>
          <p className="text-sm text-gray-600 ml-16">
            {group.members.length} membre{group.members.length > 1 ? "s" : ""}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Classement des membres
          </h2>

          <div className="space-y-3">
            {memberStats.map((member, index) => (
              <div
                key={member.userId}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition"
              >
                {/* Rank */}
                <div className="shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {member.name}
                  </h3>
                </div>

                {/* Stats */}
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Trophy className="w-4 h-4 text-yellow-600" />
                    <span className="text-gray-700">Niv. {member.level}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Target className="w-4 h-4 text-blue-600" />
                    <span className="text-gray-700">{member.constance}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Trophy className="w-4 h-4 text-purple-600" />
                    <span className="text-gray-700">{member.points} XP</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-green-600" />
                    <span className="text-gray-700">{member.daysTracked}j</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
