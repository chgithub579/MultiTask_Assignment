import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import FilterControls from "./FilterControls";

export default function TodoApp() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );
  const [filter, setFilter] = useState("all");
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), text, completed: false, priority }
    ]);
    setText("");
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div>
      <h2>Todo App</h2>

      <form onSubmit={addTask}>
        <input value={text} onChange={e => setText(e.target.value)} />
        <select onChange={e => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button>Add</button>
      </form>

      <FilterControls setFilter={setFilter} />

      {filteredTasks.map(task => (
        <TodoItem key={task.id} task={task} setTasks={setTasks} />
      ))}
    </div>
  );
}
