"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Item = void 0;
const mongoose_1 = require("mongoose");
const listItems = new mongoose_1.Schema({
    title: {
        type: String
    },
    anons: {
        type: String
    },
    full_text: {
        type: String
    },
    img: {
        type: String
    },
    gif: {
        type: String
    }
});
exports.Item = (0, mongoose_1.model)('listItem', listItems);
