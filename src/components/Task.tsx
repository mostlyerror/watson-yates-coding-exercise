import { TaskData } from "../types/Task";
import Checkbox from "./Checkbox";

export default function Task({ task }: { task: TaskData }) {
  return (
    <>
      <td className="border-b border-gray-200 px-4 py-3">
        <Checkbox task_id={task.id as number} isDone={task.isDone} />
      </td>
      <td
        className={`border-b border-gray-200 px-4 py-3 text-base font-normal ${
          task.isDone
            ? "line-through text-gray-400"
            : "text-gray-900"
        }`}
      >
        {task.name}
      </td>
    </>
  );
}
