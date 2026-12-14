
import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useAuth } from "../pages/auth.jsx";

function Login() {
  const [name, setName] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogin() {
    if (!name.trim()) return;

    login(name);

    const from = location.state?.from?.pathname || "/movies";

    navigate(from, { replace: true });
  }

  return (
    <div>
      <h1>Login</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleLogin}>
        התחבר
      </button>
    </div>
  );
}

export default Login;
