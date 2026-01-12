export async function updateTaskStatus(taskId: number, isDone: boolean) {
  const res = await fetch("/api/tasks", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: taskId, isDone })
  });
  return res.json();
}
