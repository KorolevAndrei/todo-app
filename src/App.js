import React, { useState } from "react";
import Todo from "./components/Todo";
import FilterButton from "./components/FilterButton";

const FILTER_MAP = {
  Все: () => true,
  Активные: (task) => !task.completed,
  Выполненные: (task) => task.completed,
};

const FILTER_NAMES = Object.keys(FILTER_MAP);

function App() {
  const [tasks, setTasks] = useState([]);
  const [name, setName] = useState("");
  const [filter, setFilter] = useState("Все");

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") return;
    const newTask = {
      id: Date.now(),
      name: name,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setName("");
  }

  function toggleTaskCompleted(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function deleteTask(id) {
    const remainingTasks = tasks.filter((task) => task.id !== id);
    setTasks(remainingTasks);
  }

  function editTask(id, newName) {
    const editedTaskList = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, name: newName };
      }
      return task;
    });
    setTasks(editedTaskList);
  }

  const taskList = tasks
    .filter(FILTER_MAP[filter])
    .map((task) => (
      <Todo
        id={task.id}
        name={task.name}
        completed={task.completed}
        key={task.id}
        toggleTaskCompleted={toggleTaskCompleted}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    ));

  const filterList = FILTER_NAMES.map((fname) => (
    <FilterButton
      key={fname}
      name={fname}
      isPressed={fname === filter}
      setFilter={setFilter}
    />
  ));

  return (
    <div>
      <h1>Todo</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Что нужно сделать?"
        />
        <button type="submit">Добавить</button>
      </form>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {filterList}
      </div>
      <ul>
        {taskList}
      </ul>
    </div>
  );
}

export default App;