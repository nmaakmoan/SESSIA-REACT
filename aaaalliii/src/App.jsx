import { useState } from "react";

export default function App() {
const [input, setInput] = useState("");
const [tasks, setTasks] = useState([]);

function addTask() {
if (!input.trim()) return;

setTasks([
  ...tasks,
  { id: Date.now(), text: input, done: false }
]);

setInput("");
}

function toggleTask(id) {
setTasks(tasks.map(task =>
task.id === id ? { ...task, done: !task.done } : task
));
}

function deleteTask(id) {
setTasks(tasks.filter(task => task.id !== id));
}

const remaining = tasks.filter(task => !task.done).length;

return (
<div>
<h1>Todo List</h1>

  <input
    value={input}
    onChange={e => setInput(e.target.value)}
    placeholder="Новая задача"
  />

  <button onClick={addTask}>Добавить</button>

  {tasks.map(task => (
    <div key={task.id}>
      <span
        onClick={() => toggleTask(task.id)}
        style={{
          textDecoration: task.done ? "line-through" : "none"
        }}
      >
        {task.text}
      </span>

      <button onClick={() => deleteTask(task.id)}>
        Удалить
      </button>
    </div>
  ))}

  <h3>Осталось задач: {remaining}</h3>
</div>
);
}