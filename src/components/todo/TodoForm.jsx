import React, { useState, useRef } from "react";
import { Plus } from "lucide-react";
import { Input } from "../common/Input.jsx";
import { Button } from "../common/Button.jsx";

export const TodoForm = React.memo(({ onAdd }) => {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAdd(text)) {
      setText("");
    } else {
      inputRef.current?.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="flex gap-3">
        <Input
          ref={inputRef}
          type="text"
          placeholder="Bugün ne yapmak istersin?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoFocus
        />
        <Button type="submit" variant="primary" className="px-6 h-[52px]">
          <Plus size={24} />
          <span className="hidden sm:inline">Ekle</span>
        </Button>
      </div>
    </form>
  );
});
