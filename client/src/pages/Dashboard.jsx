import { useEffect, useState } from "react";
import API from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(res.data || []);
    } catch (error) {
      console.log("Task fetch error:", error);
      setTasks([]);
    }
  };

  const addTask = async (task) => {
    try {
      await API.post("/tasks", task, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchTasks();
    } catch (error) {
      console.log("Add task error:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container mt-5">
      <h2>Task Dashboard</h2>

      <TaskForm addTask={addTask} />

      <TaskList tasks={tasks} />
    </div>
  );
}

export default Dashboard;