import type { ButtonHTMLAttributes, ReactNode } from "react";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function PrimaryButton({ children, className = "", ...props }: PrimaryButtonProps) {
  return (
    <button
      className={`
        rounded border border-neutral-900 bg-neutral-900 px-5 py-2.5
        text-sm font-medium text-white transition-colors
        hover:bg-neutral-700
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

