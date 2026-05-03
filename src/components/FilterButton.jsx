import React from "react";

function FilterButton({ name, isPressed, setFilter }) {
  return (
    <button
      type="button"
      onClick={() => setFilter(name)}
      style={{
        padding: "8px 16px",
        border: isPressed ? "2px solid #4caf50" : "1px solid #ccc",
        backgroundColor: isPressed ? "#4caf50" : "white",
        color: isPressed ? "white" : "#333",
        borderRadius: "4px",
        cursor: "pointer",
        fontWeight: isPressed ? "bold" : "normal",
      }}
    >
      {name}
    </button>
  );
}

export default FilterButton;