"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ClassType = "Guerrier" | "Sage" | "Alchimiste";

interface ClassBadgeProps {
  classType: ClassType;
  level: number;
  className?: string;
}

const classConfig = {
  Guerrier: {
    color: "from-red-500 to-red-700",
    icon: "⚔️",
  },
  Sage: {
    color: "from-purple-500 to-purple-700",
    icon: "📚",
  },
  Alchimiste: {
    color: "from-green-500 to-green-700",
    icon: "⚗️",
  },
};

export function ClassBadge({ classType, level, className }: ClassBadgeProps) {
  const config = classConfig[classType];

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={cn(
        "inline-flex items-center gap-3 px-6 py-3 rounded-full",
        "bg-linear-to-r text-white font-bold shadow-lg",
        config.color,
        className
      )}
    >
      <span className="text-2xl">{config.icon}</span>
      <div>
        <div className="text-lg">{classType}</div>
        <div className="text-sm opacity-90">Niveau {level}</div>
      </div>
    </motion.div>
  );
}
