// src/app/components/ui/Button.tsx
"use client";
import React, { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
}

export function Button({
  children,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  // 1. Safely resolve the hashed CSS module class identifier
  const variantClass = styles[variant] || "";

  // 2. Stitch the base button styles, hashed variant styles, and custom external class names together
  const combinedClasses = `${styles.btn} ${variantClass} ${className}`.trim();

  return (
    <button type={type} className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
