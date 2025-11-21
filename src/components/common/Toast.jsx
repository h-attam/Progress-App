import React from "react";
import { AlertCircle, Check, X } from "lucide-react";

export const Toast = ({ message, type, onClose }) => {
  if (!message) return null;

  const styles = {
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    error: "bg-red-50 text-red-700 border-red-200",
    info: "bg-sky-50 text-sky-700 border-sky-200",
  };

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-xl shadow-lg border ${styles[type]} animate-slide-up`}
    >
      {type === "error" ? <AlertCircle size={20} /> : <Check size={20} />}
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100">
        <X size={18} />
      </button>
    </div>
  );
};
