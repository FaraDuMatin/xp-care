/**
 * Système de classes et évolution des patients
 */

export type ClassType = "Guerrier" | "Sage" | "Alchimiste";

export interface PlayerStats {
  constance: number; // Pourcentage de jours suivis
  points: number; // Total des points accumulés
  daysTracked: number; // Nombre de jours suivis
}

export interface ClassEvolution {
  classType: ClassType;
  level: number;
}

/**
 * Calcule le niveau de classe basé sur la constance
 */
export function calculateClassLevel(constance: number): number {
  if (constance >= 90) return 5;
  if (constance >= 75) return 4;
  if (constance >= 60) return 3;
  if (constance >= 40) return 2;
  return 1;
}

/**
 * Détermine la classe basée sur le comportement de l'utilisateur
 * Pour le MVP, on assigne aléatoirement, mais peut être personnalisé plus tard
 */
export function determineClass(userId: string): ClassType {
  // Simple hash pour assigner une classe de façon déterministe
  const hash = userId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const classes: ClassType[] = ["Guerrier", "Sage", "Alchimiste"];
  return classes[hash % 3];
}

/**
 * Calcule les statistiques d'un patient
 */
export function calculateStats(
  progressEntries: Array<{ date: Date; choiceValue: number }>
): PlayerStats {
  const totalDays = progressEntries.length;
  const totalPoints = progressEntries.reduce((sum, entry) => sum + entry.choiceValue, 0);

  // Calcul de la constance (jours avec suivi sur les 30 derniers jours)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const recentEntries = progressEntries.filter(
    (entry) => entry.date >= thirtyDaysAgo
  );

  const constance = totalDays > 0 ? Math.round((recentEntries.length / 30) * 100) : 0;

  return {
    constance: Math.min(constance, 100),
    points: totalPoints,
    daysTracked: totalDays,
  };
}

/**
 * Obtient l'évolution complète du joueur
 */
export function getPlayerEvolution(
  userId: string,
  stats: PlayerStats
): ClassEvolution {
  const classType = determineClass(userId);
  const level = calculateClassLevel(stats.constance);

  return {
    classType,
    level,
  };
}
