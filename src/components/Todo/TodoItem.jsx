export default function TodoItem({ task, setTasks }) {
  return (
    <div>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() =>
          setTasks(prev =>
            prev.map(t =>
              t.id === task.id ? { ...t, completed: !t.completed } : t
            )
          )
        }
      />
      <span style={{ textDecoration: task.completed ? "line-through" : "" }}>
        {task.text} ({task.priority})
      </span>
      <button onClick={() =>
        setTasks(prev => prev.filter(t => t.id !== task.id))
      }>
        Delete
      </button>
    </div>
  );
}
