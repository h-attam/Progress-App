import React from "react";
import { Trash2 } from "lucide-react";

export const TodoStats = ({ stats, onClearCompleted }) => {
  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      <div className="bg-sky-50 dark:bg-sky-900/20 p-4 rounded-2xl text-center border border-sky-100 dark:border-sky-800">
        <div className="text-2xl font-bold text-sky-600 dark:text-sky-400">
          {stats.total}
        </div>
        <div className="text-xs text-sky-800 dark:text-sky-300 uppercase tracking-wider font-semibold">
          Toplam
        </div>
      </div>
      <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-2xl text-center border border-amber-100 dark:border-amber-800">
        <div className="text-2xl font-bold text-amber-500 dark:text-amber-400">
          {stats.active}
        </div>
        <div className="text-xs text-amber-800 dark:text-amber-300 uppercase tracking-wider font-semibold">
          Aktif
        </div>
      </div>
      <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-2xl text-center border border-emerald-100 dark:border-emerald-800">
        <div className="text-2xl font-bold text-emerald-500 dark:text-emerald-400">
          %{stats.percentage}
        </div>
        <div className="text-xs text-emerald-800 dark:text-emerald-300 uppercase tracking-wider font-semibold">
          Başarı
        </div>
      </div>

      {stats.completed > 0 && (
        <div className="col-span-3 flex justify-end">
          <button
            onClick={onClearCompleted}
            className="text-xs text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 transition-colors flex items-center gap-1"
          >
            <Trash2 size={12} />
            Tamamlananları Temizle
          </button>
        </div>
      )}
    </div>
  );
};
