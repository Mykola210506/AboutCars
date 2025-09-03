import { Router } from "express";
import { Comment } from "../models/Comments";

const router = Router();

router.post("/:articleId", async (req, res) => {
  try {
    const { author, text } = req.body;
    const { articleId } = req.params;

    const comment = new Comment({ articleId, author, text });
    const saved = await comment.save();

    res.status(201).json(saved);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error saving comment");
  }
});

router.get("/:articleId", async (req, res) => {
  try {
    const { articleId } = req.params;
    const comments = await Comment.find({ articleId }).sort({ createdAt: -1 });
    res.status(200).json(comments);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error fetching comments");
  }
});

export const CommentsRouter = router;