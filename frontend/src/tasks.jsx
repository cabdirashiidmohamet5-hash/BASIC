import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {Button} from '@/components/ui/button'

async function createTodo(newTasks) {
  const response = await fetch("http://localhost:3000/api/tasks/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTasks),
  });

  if (!response.ok) throw new Error("Failed to create tasks");

  return response.json();
}

function Tasks() {
  const [task, setTask] = useState("");

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      console.log("task created.....");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      setTask("");
    },
  });

  function handleAdd() {
    mutation.mutate({
      title: task,
      completed: false,
    });
  }

  

  return (
    <div>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      {/* <button onClick={handleAdd}>ADD Task</button> */}
      <Button onClick={handleAdd}>ADD TASK</Button>

      {/* {mutation.isPending && <p>Adding...</p>}
      {mutation.isError && <p>{mutation.error.message}</p>} */}
    </div>
  );
}

export default Tasks;
