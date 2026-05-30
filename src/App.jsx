import React, { useState, useEffect } from "react";
import TaskItem from "./components/TaskItem";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);

  // load tasks from local storage on page load
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // save tasks to local storage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleAddItem() {
    if (inputValue.trim() === "") {
      alert("Please enter an item");
      return;
    }
    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInputValue("");
  }

  function handleToggle(id) {
    const updated = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updated);
  }

  function handleDelete(id) {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
  }

  function handleClearCompleted() {
    const updated = tasks.filter((task) => task.completed === false);
    setTasks(updated);
  }

  const hasCompleted = tasks.some((task) => task.completed === true);

  return (
    <div className="app">
      <div className="card">
        <h1 className="card-title">Grocery Bud</h1>

        <div className="input-row">
          <input
            type="text"
            className="task-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
          />
          <button className="btn-add" onClick={handleAddItem}>
            Add Item
          </button>
        </div>

        {tasks.length > 0 && (
          <div className="tasks-section">
            <div className="tasks-list">
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  id={task.id}
                  text={task.text}
                  completed={task.completed}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))}
            </div>

            {hasCompleted && (
              <button className="btn-clear" onClick={handleClearCompleted}>
                Clear Completed
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
