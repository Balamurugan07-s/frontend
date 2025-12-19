import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import Add from "./Add";
import Edit from "./Edit";

export default function App() {
  const [todos, setTodos] = useState([]);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route 
        path="/dashboard"
        element={<Dashboard todos={todos} setTodos={setTodos} />}
      />

      <Route path="/add" element={<Add todos={todos} setTodos={setTodos} />} />
      <Route path="/edit/:id" element={<Edit todos={todos} setTodos={setTodos} />} />
    </Routes>
  );
}
