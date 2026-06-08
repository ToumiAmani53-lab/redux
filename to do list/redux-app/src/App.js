import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, deleteTask, toggleTask } from "./reducers/actions";

function App() {
  const [input, setInput] = useState("");
  const tasks = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch(addTask(input));
    setInput("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h1>To Do List Redux</h1>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ajouter une tâche"
      />

      <button onClick={handleAdd}>Ajouter</button>

      <ul style={{ listStyle: "none", marginTop: 20 }}>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginBottom: 10 }}>
            <span
              onClick={() => dispatch(toggleTask(index))}
              style={{
                cursor: "pointer",
                textDecoration: task.completed ? "line-through" : "none",
                marginRight: 10,
              }}
            >
              {task.text}
            </span>

            <button onClick={() => dispatch(deleteTask(index))}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;