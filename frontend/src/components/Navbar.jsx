import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ name }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    navigate("/login");
  };

  return (
    <div
      style={{
        padding: "15px",
        background: "#eee",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>Mini LinkedIn</h2>

      <div>
        {name && <b>{name}</b>}

        <Link to="/create" style={{ marginLeft: 20 }}>
          Create Post
        </Link>

        <button
          onClick={logout}
          style={{
            marginLeft: 20,
            cursor: "pointer",
            border: "none",
            background: "transparent",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
