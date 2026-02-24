import { useState } from "react";

function Support() {

  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    setMessage("Request Submitted Successfully ✅");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>

      <h2 className="text-center text-primary">
        Support & Counseling
      </h2>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter Your Name"
      />

      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter Your Email"
      />

      <textarea
        className="form-control mb-3"
        placeholder="Describe your issue"
        rows="4"
      ></textarea>

      <button
        className="btn btn-danger w-100"
        onClick={handleSubmit}
      >
        Submit Request
      </button>

      {message && (
        <p className="text-success mt-3 text-center">
          {message}
        </p>
      )}

    </div>
  );
}

export default Support;