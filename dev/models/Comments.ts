import { Schema, model } from "mongoose";

const commentSchema = new Schema({
  articleId: {
    type: Schema.Types.ObjectId,
    ref: "listItem",
    required: true
  },
  author: String,
  text: String,
});

export const Comment = model("Comment", commentSchema);