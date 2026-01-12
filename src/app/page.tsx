"use client";

import { useState } from "react";
import TaskTable from "../components/TaskTable";
import Task from "../components/Task";
import { useTasks } from "../hooks/useTasks";
import type { TaskData } from "../types/Task";
import AddItem from "../components/AddItem";

export default function Home() {
  const { tasks, loading, error } = useTasks();
  const [showCompletedOnly, setShowCompletedOnly] = useState(false);

  const filteredTasks = showCompletedOnly
    ? tasks?.filter((task: TaskData) => task.isDone)
    : tasks;

  return (
    <>
      {error && <div>Error loading data: {error}</div>}
      {loading && <div>Loading...</div>}
      {!loading && (
        <>
          <div className="flex justify-center mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCompletedOnly}
                onChange={(e) => setShowCompletedOnly(e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">
                Show completed tasks only
              </span>
            </label>
          </div>
          <TaskTable>
            {filteredTasks && filteredTasks.length > 0 ? (
              filteredTasks.map((task: TaskData) => (
                <tr key={task.id}>
                  <Task task={task} />
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="border-b border-gray-200 px-4 py-3 text-center text-gray-500">
                  {showCompletedOnly ? "No completed tasks" : "No tasks"}
                </td>
              </tr>
            )}
          </TaskTable>
          <div className="flex justify-center mt-4">
            <AddItem />
          </div>
        </>
      )}
    </>
  );
}
