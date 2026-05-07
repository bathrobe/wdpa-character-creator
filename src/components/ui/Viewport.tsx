import type { ReactNode } from "react";

interface ViewportProps {
  children: ReactNode;
  className?: string;
}

export function Viewport({ children, className = "" }: ViewportProps) {
  return <div className={`bg-white ${className}`}>{children}</div>;
}

