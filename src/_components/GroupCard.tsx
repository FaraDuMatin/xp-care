"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Users } from "lucide-react";

interface GroupCardProps {
  name: string;
  memberCount: number;
  onClick?: () => void;
  className?: string;
}

export function GroupCard({
  name,
  memberCount,
  onClick,
  className,
}: GroupCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "bg-white rounded-xl p-6 shadow-md border border-gray-200",
        "cursor-pointer transition-shadow hover:shadow-lg",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div className="bg-blue-100 p-3 rounded-full">
          <Users className="w-6 h-6 text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg text-gray-900">{name}</h3>
          <p className="text-sm text-gray-600">
            {memberCount} {memberCount === 1 ? "membre" : "membres"}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
