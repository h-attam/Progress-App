export const generateId = () => Math.random().toString(36).substr(2, 9);

export const formatDate = (dateString) => {
  const options = {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return new Date(dateString).toLocaleDateString("tr-TR", options);
};

export const validateTodo = (text, existingTodos) => {
  if (!text || text.trim().length === 0) return "Boş bir görev eklenemez.";
  if (text.length > 100) return "Görev metni 100 karakterden uzun olamaz.";

  const isDuplicate = existingTodos.some(
    (todo) => todo.text.toLowerCase() === text.trim().toLowerCase()
  );

  if (isDuplicate) return "Bu görev zaten listenizde mevcut.";

  return null;
};
