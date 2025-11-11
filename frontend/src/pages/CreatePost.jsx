import { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  // Get token from localStorage
  const token = localStorage.getItem("token");
  console.log("FRONTEND TOKEN:", token); // ✅ Debug

  const submit = async () => {
    try {
      const res = await api.post(
        "/posts/create",
        { text },
        {
          headers: {
            authorization: token, // ✅ MUST be lowercase
          },
        }
      );

      console.log("Post response:", res.data);
      navigate("/feed");
    } catch (err) {
      console.error("Post error:", err.response?.data || err.message);
      alert("Post failed!");
    }
  };

  return (
    <div>
      <h2>Create Post</h2>

      <textarea
        id="postText"
        name="postText"
        rows="5"
        cols="40"
        placeholder="Write something..."
        onChange={(e) => setText(e.target.value)}
      />

      <br />
      <button onClick={submit}>Post</button>
    </div>
  );
}
