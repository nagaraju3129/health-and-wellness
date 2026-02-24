import { useState } from "react";

function Register() {

  const [message, setMessage] = useState("");

  const handleRegister = () => {
    setMessage("Registered Successfully ✅");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="text-center text-primary">Register</h2>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter Name"
      />

      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter Email"
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Enter Password"
      />

      <button
        className="btn btn-primary w-100"
        onClick={handleRegister}
      >
        Register
      </button>

      {message && (
        <p className="text-success mt-3 text-center">
          {message}
        </p>
      )}

    </div>
  );
}

export default Register;