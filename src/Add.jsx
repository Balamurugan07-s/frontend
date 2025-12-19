import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/add.css";

function Add()  {
  const [text, setText] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Low");
  const navigate = useNavigate();

  const addTodo = async () => {
    if (!text || !deadline) {
      alert("Enter todo and deadline");
      return;
    }

    try {
      const response = await fetch("http://localhost:5001/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          deadline,
          priority,
        }),
      });

      if (response.ok) {
        navigate("/dashboard");
      } else {
        alert("Error adding todo");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error adding todo");
    }
  };

  return (
    <div className="add-page">
      <h2>Add Todo</h2>

      <input
        type="text"
        placeholder="Todo name"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button onClick={addTodo}>Add</button>
    </div>
  );
}

export default Add;
