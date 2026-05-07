import type { ReactNode } from "react";

interface HardwareBarProps {
  leftSlot?: ReactNode;
  centerSlot?: ReactNode;
  rightSlot?: ReactNode;
}

export function HardwareBar({ leftSlot, centerSlot, rightSlot }: HardwareBarProps) {
  return (
    <div className="flex min-h-10 items-center justify-between border-b border-neutral-300 bg-neutral-100 px-3 py-2 text-neutral-700">
      <div className="flex-shrink-0">{leftSlot}</div>
      <div className="flex-1 text-center">{centerSlot}</div>
      <div className="flex-shrink-0">{rightSlot}</div>
    </div>
  );
}

export function EmbossedLabel({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-xs uppercase tracking-wide text-neutral-600">
      {children}
    </span>
  );
}

