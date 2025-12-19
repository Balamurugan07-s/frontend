import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./styles/dashboard.css";

export default function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("loggedIn")) {
      navigate("/login");
    }
    fetchTodos();
  }, [navigate]);

  const fetchTodos = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/todos");
      const data = await response.json();
      setTodos(data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/login");
  };

  // ✅ DELETE FUNCTION (UPDATED)
  const deleteTodo = async (id) => {
    try {
      await fetch(`http://localhost:5001/api/todos/${id}`, {
        method: "DELETE",
      });
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  return (
    <div className="dash-wrapper">
      
      <header className="dash-header">
        <h1>Dashboard</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="dash-card">
        <Link to="/add" className="add-btn">
          Add Todo
        </Link>

        {loading ? (
          <div className="loading">Loading todos...</div>
        ) : todos.length === 0 ? (
          <div className="empty-state">
            <h3>No todos added</h3>
            <p>Start by adding your first task 🚀</p>
          </div>
        ) :  (
          <div className="todo-list">
            {todos.map(todo => (
              <div className="todo-item" key={todo._id}>
                <div>
                  <h4>{todo.text}</h4>
                  <small>
                    ⏰{" "}
                    {todo.deadline
                      ? new Date(todo.deadline).toLocaleString()
                      : "No deadline"}
                  </small>
                  <small>Priority: {todo.priority}</small>
                </div>

                <div className="actions">
                  <Link to={`/edit/${todo._id}`}>Edit</Link>

                  {/* ✅ DELETE BUTTON FIXED */}
                  <button onClick={() => deleteTodo(todo._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
