import { useState } from "react";
import type { Column, Task } from "../types";
import KanbanColumn from "./KanbanColumn";

const initialColumns: Column[] = [
  {
    id: "todo",
    title: "TODO",
    tasks: [
      { id: "1", title: "Task 1", description: "First task to complete" },
      { id: "2", title: "Task 2", description: "Second task to complete" },
      { id: "3", title: "Task 3", description: "Third task to complete" },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    tasks: [
      { id: "4", title: "Task 4", description: "Currently working on this" },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [{ id: "5", title: "Task 5", description: "Completed task" }],
  },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);

  const handleTaskDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleTaskDragEnd = () => {
    setDraggedTask(null);
  };

  const handleDrop = (taskId: string, targetColumnId: string) => {
    if (!draggedTask) return;

    setColumns((prevColumns) => {
      const newColumns = prevColumns.map((column) => ({
        ...column,
        tasks: [...column.tasks],
      }));

      let sourceColumnIndex = -1;
      let taskIndex = -1;

      for (let i = 0; i < newColumns.length; i++) {
        const index = newColumns[i].tasks.findIndex(
          (task) => task.id === taskId,
        );
        if (index !== -1) {
          sourceColumnIndex = i;
          taskIndex = index;
          break;
        }
      }

      if (sourceColumnIndex === -1) return prevColumns;

      const targetColumnIndex = newColumns.findIndex(
        (col) => col.id === targetColumnId,
      );

      if (targetColumnIndex === -1) return prevColumns;

      if (sourceColumnIndex === targetColumnIndex) {
        return prevColumns;
      }

      const task = newColumns[sourceColumnIndex].tasks[taskIndex];
      newColumns[sourceColumnIndex].tasks.splice(taskIndex, 1);
      newColumns[targetColumnIndex].tasks.push(task);

      return newColumns;
    });
  };

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {columns.map((column) => (
        <KanbanColumn
          key={column.id}
          column={column}
          onDrop={handleDrop}
          onTaskDragStart={handleTaskDragStart}
          onTaskDragEnd={handleTaskDragEnd}
        />
      ))}
    </div>
  );
}

