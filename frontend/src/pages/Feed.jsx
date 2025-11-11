import { useEffect, useState } from "react";
import { api } from "../api";
import Navbar from "../components/Navbar";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const name = localStorage.getItem("name");

  useEffect(() => {
    api.get("/posts/all").then((res) => setPosts(res.data));
  }, []);

  return (
    <div>
      <Navbar name={name} />
      <h2>Feed</h2>

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            padding: "10px",
            border: "1px solid gray",
            margin: "10px 0",
          }}
        >
          <b>{post.userName}</b>
          <p>{post.text}</p>
          <small>{new Date(post.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}
