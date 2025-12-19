import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./styles/register.css";

export default function Register()  {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const navigate = useNavigate();

  const signup = () => {
    if (!username || !email || !password || !confirm) {
      alert("All fields required");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    const user = { username, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup successful");
    navigate("/login");
  };

  return (
    <div className="auth-box">
      <h2>Sign Up</h2>

      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <input type="password" placeholder="Confirm Password" onChange={e => setConfirm(e.target.value)} />

      <button onClick={signup}>Create Account</button>

      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
