import type { ButtonHTMLAttributes, ReactNode } from "react";

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function SecondaryButton({ children, className = "", ...props }: SecondaryButtonProps) {
  return (
    <button
      className={`
        rounded border border-neutral-300 bg-white px-5 py-2.5
        text-sm font-medium text-neutral-900 transition-colors
        hover:bg-neutral-100
        focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2
        disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

