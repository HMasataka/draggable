import { useState } from "react";
import type { Task } from "../types";

interface TaskCardProps {
  task: Task;
  onDragStart?: (task: Task) => void;
  onDragEnd?: () => void;
}

export default function TaskCard({
  task,
  onDragStart,
  onDragEnd,
}: TaskCardProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.setData("text/plain", task.id);
    e.dataTransfer.effectAllowed = "move";
    onDragStart?.(task);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    onDragEnd?.();
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`
        bg-white rounded-lg shadow-sm p-4 mb-2 cursor-grab
        border border-gray-200 hover:border-gray-300
        transition-all duration-200 ease-in-out
        ${isDragging ? "opacity-50 rotate-2" : "hover:shadow-md"}
      `}
    >
      <h3 className="font-semibold text-gray-800 mb-2">{task.title}</h3>
      {task.description && (
        <p className="text-sm text-gray-600">{task.description}</p>
      )}
    </div>
  );
}

