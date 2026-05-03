import React, { useState } from "react";

function Todo({ id, name, completed, toggleTaskCompleted, deleteTask, editTask }) {
  const [isEditing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");

  function handleChange(e) {
    setNewName(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (newName.trim() === "") return;
    editTask(id, newName);
    setNewName("");
    setEditing(false);
  }

  const viewTemplate = (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%" }}>
      <input
        type="checkbox"
        checked={completed}
        onChange={() => toggleTaskCompleted(id)}
      />
      <span style={{
        textDecoration: completed ? "line-through" : "none",
        flex: 1,
      }}>
        {name}
      </span>
      <button onClick={() => setEditing(true)}>Редактировать</button>
      <button onClick={() => deleteTask(id)}>Удалить</button>
    </div>
  );

  const editingTemplate = (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", width: "100%" }}>
      <input
        type="text"
        value={newName}
        onChange={handleChange}
        placeholder="Новое название"
        style={{ flex: 1, padding: "6px" }}
      />
      <button type="submit">Сохранить</button>
      <button type="button" onClick={() => setEditing(false)}>Отмена</button>
    </form>
  );

  return (
    <li>
      {isEditing ? editingTemplate : viewTemplate}
    </li>
  );
}

export default Todo;