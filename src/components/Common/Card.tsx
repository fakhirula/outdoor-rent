import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-none overflow-hidden transition-all duration-200 shadow-sm ${
        hover ? "hover:shadow-lg" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
