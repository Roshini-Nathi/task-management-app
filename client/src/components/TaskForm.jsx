import { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Pending");

  const submit = (e) => {
    e.preventDefault();

    addTask({
      title,
      status,
    });

    setTitle("");
    setStatus("Pending");
  };

  return (
    <form onSubmit={submit}>
      <input
        className="form-control mb-3"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select
        className="form-control mb-3"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <button className="btn btn-success">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;