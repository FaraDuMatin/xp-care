"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ChoiceButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary" | "tertiary";
  className?: string;
  disabled?: boolean;
}

export function ChoiceButton({
  children,
  onClick,
  variant = "primary",
  className,
  disabled = false,
}: ChoiceButtonProps) {
  const variantStyles = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-green-600 hover:bg-green-700 text-white",
    tertiary: "bg-gray-600 hover:bg-gray-700 text-white",
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "w-full py-8 px-6 rounded-2xl text-2xl font-bold shadow-lg transition-colors",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </motion.button>
  );
}
