import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./styles/login.css";

export default function Login() {
  const [userInput, setUserInput] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("User not found. Please sign up.");
      navigate("/register");
      return;
    }

    const isValidUser =
      (userInput === savedUser.username || userInput === savedUser.email) &&
      password === savedUser.password;

    if (isValidUser)  {
      localStorage.setItem("loggedIn", "true");
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>

      <input
        placeholder="Username or Email"
        onChange={e => setUserInput(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>

      <p>
        No account? <Link to="/register">Sign Up</Link>
      </p>
    </div>
  );
}
