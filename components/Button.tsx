import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  props?: React.ComponentProps<"button">;
  variant?: "default" | "outline" | "danger" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
}

const variants = {
  default: "bg-primary text-white hover:bg-primary/90",
  danger: "bg-danger text-white hover:bg-danger/90",
  outline:
    "border border-black/10 bg-white hover:bg-black/5 dark:bg-white/5 dark:border-white/10",
  ghost: "hover:bg-black/5 dark:hover:bg-white/5",
};

const sizes = {
  default: "h-10 px-4 py-2",
  sm: "h-9 rounded-lg px-3",
  lg: "h-11 rounded-lg px-8",
};

function Button({
  children,
  variant = "default",
  size = "default",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center shadow-sm justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
