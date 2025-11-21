import React from "react";

export const Input = React.forwardRef(
  ({ className = "", error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={`w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors duration-200 bg-white dark:bg-gray-800 dark:text-white
          ${
            error
              ? "border-red-300 focus:border-red-500 placeholder-red-300"
              : "border-gray-100 dark:border-gray-700 focus:border-sky-400 dark:focus:border-sky-500"
          } ${className}`}
          {...props}
        />
      </div>
    );
  }
);
