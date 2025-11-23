/**
 * Calcul des statistiques de progression pour les patients
 */

export interface PlayerStats {
  constance: number; // Pourcentage de jours suivis
  points: number; // Total des points accumulés
  daysTracked: number; // Nombre de jours suivis
  level: number; // Niveau actuel du joueur
  xpForNextLevel: number; // XP nécessaire pour le prochain niveau
  currentLevelXP: number; // XP accumulé dans le niveau actuel
}

/**
 * Constantes pour le système de progression linéaire
 * Formule: XP(n) = XP_base + (n-1) × XP_step
 */
const XP_BASE = 100;
const XP_STEP = 50;

/**
 * Calcule l'XP requis pour atteindre un niveau donné
 */
export function calculateXPForLevel(level: number): number {
  return XP_BASE + (level - 1) * XP_STEP;
}

/**
 * Calcule le niveau et l'XP du niveau actuel à partir du total de points
 */
export function calculateLevelFromXP(totalXP: number): {
  level: number;
  currentLevelXP: number;
  xpForNextLevel: number;
} {
  let level = 1;
  let xpUsed = 0;

  // Trouve le niveau actuel en soustrayant l'XP nécessaire pour chaque niveau
  while (true) {
    const xpNeeded = calculateXPForLevel(level);
    if (xpUsed + xpNeeded > totalXP) {
      // On est au bon niveau
      const currentLevelXP = totalXP - xpUsed;
      return {
        level,
        currentLevelXP,
        xpForNextLevel: xpNeeded,
      };
    }
    xpUsed += xpNeeded;
    level++;
  }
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

  // Calcul du niveau basé sur les points totaux
  const levelInfo = calculateLevelFromXP(totalPoints);

  return {
    constance: Math.min(constance, 100),
    points: totalPoints,
    daysTracked: totalDays,
    level: levelInfo.level,
    xpForNextLevel: levelInfo.xpForNextLevel,
    currentLevelXP: levelInfo.currentLevelXP,
  };
}
