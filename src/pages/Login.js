import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (email && password) {
      navigate("/dashboard");
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center text-primary">Login</h2>

      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-success w-100"
        onClick={handleLogin}
      >
        Login
      </button>
    </div>
  );
}

export default Login;