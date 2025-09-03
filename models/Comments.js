"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Comment = void 0;
const mongoose_1 = require("mongoose");
const commentSchema = new mongoose_1.Schema({
    articleId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "listItem",
        required: true
    },
    author: String,
    text: String,
});
exports.Comment = (0, mongoose_1.model)("Comment", commentSchema);
