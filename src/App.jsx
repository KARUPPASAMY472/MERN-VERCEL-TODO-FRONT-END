import { useState, useEffect } from "react";
import axios from "axios";

const API = import.meta.env.VITE_BACKEND_URL;

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // ✅ Fetch Todos
  useEffect(() => {
    axios.get(`${API}/todos`).then((res) => setTodos(res.data));
  }, []);

  // ✅ Add Todo
  const addTodo = async () => {
    if (!task.trim()) return;
    const res = await axios.post(`${API}/todos`, { task });
    setTodos([...todos, res.data]);
    setTask("");
  };

  // ✅ Toggle Complete
  const toggleTodo = async (id, completed) => {
    const res = await axios.put(`${API}/todos/${id}`, { completed: !completed });
    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  // ✅ Delete Todo
  const deleteTodo = async (id) => {
    await axios.delete(`${API}/todos/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  return (
    <div className="p-8 max-w-md mx-auto text-center">
      <h1 className="text-2xl font-bold mb-4">📝 Todo App (MERN)</h1>
      <div className="flex gap-2 mb-4">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
          className="border p-2 flex-1"
        />
        <button onClick={addTodo} className="bg-blue-500 text-white px-4">
          Add
        </button>
      </div>

      {todos.map((t) => (
        <div key={t._id} className="flex justify-between mb-2 border p-2">
          <span
            onClick={() => toggleTodo(t._id, t.completed)}
            className={t.completed ? "line-through text-gray-500" : ""}
          >
            {t.task}
          </span>
          <button onClick={() => deleteTodo(t._id)} className="text-red-500">
            ✖
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
