import type { ReactNode } from "react";

interface FrameProps {
  children: ReactNode;
  className?: string;
}

export function Frame({ children, className = "" }: FrameProps) {
  return (
    <div className={`flex flex-col border border-neutral-300 bg-white ${className}`}>
      {children}
    </div>
  );
}

