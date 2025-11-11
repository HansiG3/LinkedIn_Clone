import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to Mini LinkedIn</h1>
      <p>Please login or signup to continue</p>

      <div style={{ marginTop: "30px" }}>
        <Link
          to="/login"
          style={{
            marginRight: "20px",
            padding: "10px 20px",
            border: "1px solid #000",
            borderRadius: "5px",
          }}
        >
          Login
        </Link>

        <Link
          to="/signup"
          style={{
            padding: "10px 20px",
            border: "1px solid #000",
            borderRadius: "5px",
          }}
        >
          Signup
        </Link>
      </div>
    </div>
  );
}
