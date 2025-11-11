import express from "express";
import Post from "../models/Post.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create post
router.post("/create", auth, async (req, res) => {
  console.log("Token User:", req.user); // check user
  console.log("Post Body:", req.body); // check text is received

  try {
    const post = new Post({
      userId: req.user.id,
      userName: req.user.name,
      text: req.body.text,
    });

    await post.save();
    res.json({ msg: "Post Created" });
  } catch (err) {
    console.error('Error creating post:', err && err.message ? err.message : err);
    res.status(500).json({ msg: 'Failed to create post', error: err && err.message });
  }
});


// Get all posts
router.get("/all", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

export default router;


