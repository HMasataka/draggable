import { useState } from "react";
import type { Column, Task } from "../types";
import TaskCard from "./TaskCard";

interface KanbanColumnProps {
  column: Column;
  onDrop?: (taskId: string, targetColumnId: string) => void;
  onTaskDragStart?: (task: Task) => void;
  onTaskDragEnd?: () => void;
}

export default function KanbanColumn({
  column,
  onDrop,
  onTaskDragStart,
  onTaskDragEnd,
}: KanbanColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData("text/plain");
    onDrop?.(taskId, column.id);
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 w-80 min-h-96">
      <h2 className="font-bold text-lg mb-4 text-gray-700 flex items-center">
        {column.title}
        <span className="ml-2 bg-gray-200 text-gray-600 text-xs rounded-full px-2 py-1">
          {column.tasks.length}
        </span>
      </h2>
      <div
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          min-h-80 rounded-lg transition-colors duration-200
          ${isDragOver ? "bg-blue-50 border-2 border-dashed border-blue-300" : ""}
        `}
      >
        {column.tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDragStart={onTaskDragStart}
            onDragEnd={onTaskDragEnd}
          />
        ))}
      </div>
    </div>
  );
}

