import React from "react";

export const Button = React.memo(
  ({
    children,
    onClick,
    variant = "primary",
    className = "",
    type = "button",
    disabled = false,
    title,
  }) => {
    const baseStyle =
      "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";

    const variants = {
      primary:
        "bg-sky-500 hover:bg-sky-600 text-white shadow-md shadow-sky-200 dark:shadow-none focus:ring-sky-400",
      secondary:
        "bg-amber-400 hover:bg-amber-500 text-white shadow-md shadow-amber-200 dark:shadow-none focus:ring-amber-400",
      danger:
        "bg-red-400 hover:bg-red-500 text-white shadow-md shadow-red-200 dark:shadow-none focus:ring-red-400",
      ghost:
        "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300",
      outline:
        "border-2 border-gray-200 dark:border-gray-600 hover:border-sky-400 text-gray-500 dark:text-gray-400",
    };

    return (
      <button
        type={type}
        className={`${baseStyle} ${variants[variant]} ${className}`}
        onClick={onClick}
        disabled={disabled}
        title={title}
      >
        {children}
      </button>
    );
  }
);
