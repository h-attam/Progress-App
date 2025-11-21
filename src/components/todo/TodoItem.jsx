import React, { useState, useEffect, useRef } from "react";
import { Edit2, Trash2, Check, Calendar } from "lucide-react";
import { Button } from "../common/Button.jsx";
import { formatDate } from "../../utils/helpers.js";

export const TodoItem = React.memo(({ todo, onDelete, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      editInputRef.current?.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim() === todo.text) {
      setIsEditing(false);
      return;
    }
    if (onEdit(todo.id, editText)) {
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`group flex items-center justify-between p-4 mb-3 bg-white dark:bg-gray-800 rounded-xl border border-transparent hover:border-sky-100 dark:hover:border-gray-600 shadow-sm hover:shadow-md transition-all duration-200 ${
        todo.completed ? "opacity-75 bg-gray-50 dark:bg-gray-800/50" : ""
      }`}
    >
      <div
        className="flex items-center gap-4 flex-1 overflow-hidden cursor-pointer"
        onClick={(e) => {
          if (!isEditing) onToggle(todo.id);
        }}
      >
        <button
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-200
            ${
              todo.completed
                ? "bg-emerald-400 border-emerald-400 text-white"
                : "border-gray-300 dark:border-gray-500 hover:border-emerald-400"
            }`}
        >
          {todo.completed && <Check size={14} strokeWidth={3} />}
        </button>

        {isEditing ? (
          <div
            className="flex-1 flex gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={editInputRef}
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              className="w-full px-2 py-1 bg-gray-50 dark:bg-gray-700 rounded border border-sky-200 dark:border-sky-500 focus:outline-none dark:text-white"
            />
          </div>
        ) : (
          <div className="flex flex-col overflow-hidden">
            <span
              className={`text-base truncate transition-all duration-200 select-none
                ${
                  todo.completed
                    ? "text-gray-400 dark:text-gray-500 line-through"
                    : "text-gray-700 dark:text-gray-200 font-medium"
                }`}
            >
              {todo.text}
            </span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500 flex items-center gap-1 mt-0.5">
              <Calendar size={10} />
              {formatDate(todo.createdAt)}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200 ml-2">
        {!todo.completed && !isEditing && (
          <Button
            variant="ghost"
            className="w-8 h-8 p-0 rounded-full text-sky-500 hover:bg-sky-50"
            onClick={(e) => {
              e.stopPropagation();
              setIsEditing(true);
            }}
            title="Düzenle"
          >
            <Edit2 size={16} />
          </Button>
        )}
        <Button
          variant="ghost"
          className="w-8 h-8 p-0 rounded-full text-red-400 hover:bg-red-50 hover:text-red-500"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(todo.id);
          }}
          title="Sil"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </div>
  );
});
