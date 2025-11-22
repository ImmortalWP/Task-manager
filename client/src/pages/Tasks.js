import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) navigate("/"); // redirect if not logged in
    fetchTasks();
  }, [token, navigate]);

  const fetchTasks = async () => {
    try {
      const { data } = await API.get("/tasks", { headers: { Authorization: token } });
      setTasks(data);
    } catch (err) {
      console.error(err);
    }
  };

  const addTask = async () => {
    if (!title) return;
    try {
      await API.post("/tasks", { title }, { headers: { Authorization: token } });
      setTitle("");
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`, { headers: { Authorization: token } });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Tasks</h2>
      <div>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New task" />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            {task.title} <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Tasks;
