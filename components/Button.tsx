import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
  size = "md",
}) => {
  const baseStyles =
    "inline-block font-semibold rounded-full transition-all duration-300 text-center cursor-pointer";

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantStyles = {
    primary:
      "bg-[#6F4E37] text-white hover:bg-[#8B6F47] hover:shadow-lg hover:scale-105",
    secondary:
      "bg-[#D2691E] text-white hover:bg-[#CD853F] hover:shadow-lg hover:scale-105",
    outline:
      "bg-transparent border-2 border-[#6F4E37] text-[#6F4E37] hover:bg-[#6F4E37] hover:text-white hover:shadow-lg",
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedStyles}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  );
};

export default Button;
