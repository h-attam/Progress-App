import React from "react";
import { Moon, Sun } from "lucide-react";

export const Header = ({ theme, toggleTheme }) => {
  return (
    <header className="py-8 flex items-center justify-between">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white tracking-tight flex items-center gap-3 transition-colors duration-300">
          <div className="w-3 h-10 bg-sky-500 rounded-full"></div>
          Görevlerim
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 ml-6 text-sm transition-colors duration-300">
          Gününü planla, hedeflerine ulaş.
        </p>
      </div>

      <button
        onClick={toggleTheme}
        className="p-3 rounded-2xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 text-gray-500 hover:text-sky-500 dark:text-gray-400 dark:hover:text-amber-400 transition-colors duration-300"
        title={theme === "light" ? "Koyu moda geç" : "Açık moda geç"}
      >
        {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </header>
  );
};
