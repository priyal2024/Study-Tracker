import clsx from "clsx";
import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

export default function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  const base = "inline-flex items-center rounded-md font-medium transition focus:outline-none";
  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "px-3 py-1 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-base",
  };
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: "bg-gray-900 text-white hover:bg-black shadow-sm",
    outline: "border hover:bg-gray-100",
    ghost: "hover:bg-gray-100",
  };

  return (
    <button
      type={type}
      className={clsx(base, sizes[size], variants[variant], className)}
      {...props}
    />
  );
}


