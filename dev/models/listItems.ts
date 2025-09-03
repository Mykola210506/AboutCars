import { Schema, model } from "mongoose";

const listItems = new Schema({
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
})

export const Item = model('listItem', listItems)