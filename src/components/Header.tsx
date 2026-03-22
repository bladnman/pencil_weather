"use client";

import { ChevronRight } from "lucide-react";

interface HeaderProps {
  location: string;
  date: string;
  textPrimary: string;
  textSecondary: string;
  onTap?: () => void;
  loading?: boolean;
}

export default function Header({
  location,
  date,
  textPrimary,
  textSecondary,
  onTap,
  loading,
}: HeaderProps) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <button
        data-testid="location"
        onClick={onTap}
        className="flex items-center gap-1.5 bg-transparent border-none p-0 cursor-pointer text-left active:opacity-70 transition-opacity"
      >
        <h1
          className="font-display text-[24px] font-extrabold tracking-tight"
          style={{ color: textPrimary, letterSpacing: -0.5, opacity: loading ? 0.6 : 1 }}
        >
          {location}
        </h1>
        <ChevronRight size={18} color={textSecondary} strokeWidth={2.5} />
      </button>
      <p
        className="font-body text-[14px]"
        style={{ color: textSecondary }}
      >
        {date}
      </p>
    </div>
  );
}
