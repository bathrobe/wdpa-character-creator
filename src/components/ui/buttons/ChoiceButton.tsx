import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ChoiceButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function ChoiceButton({ children, className = "", ...props }: ChoiceButtonProps) {
  return (
    <button
      className={`
        w-full rounded border border-neutral-300 bg-white px-3 py-2
        text-left text-sm text-neutral-900 transition-colors
        hover:bg-neutral-100
        focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

