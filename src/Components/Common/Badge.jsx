import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Badge = ({ children, variant = 'default', size = 'md' }) => {
  const variants = {
    default: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    error: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800",
    primary: "bg-epl-purple text-white",
    exact: "bg-epl-green text-epl-purple font-bold",
    outcome: "bg-blue-100 text-blue-800 font-bold"
  };
  
  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-0.5 text-sm",
    lg: "px-3 py-1 text-base"
  };

  return (
    <span className={cn(
      "inline-flex items-center rounded-full",
      variants[variant],
      sizes[size]
    )}>
      {children}
    </span>
  );
};

export default Badge;