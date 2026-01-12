"use client";

import { useState } from "react";
import { mutate } from "swr";
import { updateTaskStatus } from "@/services/updateTaskStatus";

export default function Checkbox({
  task_id,
  isDone,
}: {
  task_id: number;
  isDone: boolean;
}) {
  const [checked, setChecked] = useState(isDone);

  const handleClick = async () => {
    setChecked(!checked);
    await updateTaskStatus(task_id, !checked);
    mutate("/api/tasks");
  };

  return <input type="checkbox" checked={checked} onChange={handleClick} />;
}
