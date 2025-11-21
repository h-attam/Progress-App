import React from "react";
import { Search } from "lucide-react";

export const TodoFilter = React.memo(
  ({ filter, setFilter, searchQuery, setSearchQuery, count }) => {
    const filters = [
      { id: "all", label: "Tümü" },
      { id: "active", label: "Aktif" },
      { id: "completed", label: "Biten" },
    ];

    return (
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="relative w-full md:w-64 group">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-sky-500 transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Görev ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-700/50 border-transparent focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-sky-100 dark:focus:ring-sky-900 outline-none text-sm transition-all dark:text-white"
          />
        </div>

        <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg w-full md:w-auto">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex-1 md:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200
              ${
                filter === f.id
                  ? "bg-white dark:bg-gray-600 text-sky-600 dark:text-sky-300 shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
    );
  }
);
