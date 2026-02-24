import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container text-center mt-5">
      <h1>Welcome to Our Website</h1>

      <Link to="/login" className="btn btn-success m-2">
        Login
      </Link>

      <Link to="/register" className="btn btn-primary m-2">
        Register
      </Link>
    </div>
  );
}

export default Home;