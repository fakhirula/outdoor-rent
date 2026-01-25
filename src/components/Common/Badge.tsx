interface BadgeProps {
  text: string;
  variant?: "primary" | "success" | "warning" | "error";
}

export function Badge({ text, variant = "primary" }: BadgeProps) {
  const variantClasses = {
    primary: "bg-black text-white",
    success: "bg-black text-white",
    warning: "bg-black text-white",
    error: "bg-black text-white",
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-none text-sm font-semibold ${variantClasses[variant]}`}>
      {text}
    </span>
  );
}
