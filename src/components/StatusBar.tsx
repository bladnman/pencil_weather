"use client";

import { Signal, Wifi, BatteryFull } from "lucide-react";

interface StatusBarProps {
  textColor: string;
}

export default function StatusBar({ textColor }: StatusBarProps) {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const timeStr = `${hours > 12 ? hours - 12 : hours === 0 ? 12 : hours}:${minutes}`;

  return (
    <div
      className="flex items-center justify-between w-full px-6"
      style={{ height: 62 }}
    >
      <span
        className="font-body text-[16px] font-semibold"
        style={{ color: textColor }}
      >
        {timeStr}
      </span>
      <div className="flex items-center gap-1.5">
        <Signal size={16} color={textColor} strokeWidth={2.5} />
        <Wifi size={16} color={textColor} strokeWidth={2.5} />
        <BatteryFull size={22} color={textColor} strokeWidth={2} />
      </div>
    </div>
  );
}
