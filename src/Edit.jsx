import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./styles/edit.css";

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Low");

  useEffect(() => {
    fetchTodo();
  }, [id]);

  const fetchTodo = async () => {
    try {
      const response = await fetch(`http://localhost:5001/api/todos/${id}`);
      const todo = await response.json();
      if (todo) {
        setText(todo.text);
        setDeadline(todo.deadline);
        setPriority(todo.priority);
      }
    } catch (error) {
      console.error("Error fetching todo:", error);
    }
  } ;

  const update = async () => {
    try {
      const response = await fetch(`http://localhost:5001/api/todos/${id}`, {
        method: "PUT",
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
        alert("Error updating todo");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error updating todo");
    }
  };

  return (
    <div className="edit-page">
      <h2>Edit Todo</h2>

      <input
        type="text"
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

      <button onClick={update}>Update</button>
    </div>
  );
}

export default Edit;
