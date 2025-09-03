"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsRouter = void 0;
const express_1 = require("express");
const listItems_1 = require("../models/listItems");
const router = (0, express_1.Router)();
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const newItem = new listItems_1.Item(req.query);
        const result = yield newItem.save();
        if (!result)
            throw new Error("Error");
        res.status(200).send("OK");
    }
    catch (err) {
        console.log(err);
        res.status(500);
    }
}));
router.get("/", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const getItems = yield listItems_1.Item.find();
        if (!getItems)
            throw new Error("Error");
        res.status(200).send(getItems);
    }
    catch (err) {
        console.log(err);
        res.status(500);
    }
}));
router.put("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield listItems_1.Item.updateOne({ "_id": req.params.id }, { $set: req.query });
        if (!result)
            throw new Error("Error");
        res.status(200).send(result);
    }
    catch (err) {
        console.log(err);
        res.status(500);
    }
}));
router.delete("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield listItems_1.Item.deleteOne({ "_id": req.params.id });
        if (!result)
            throw new Error("Error");
        res.status(200).send(result);
    }
    catch (err) {
        console.log(err);
        res.status(500);
    }
}));
exports.ItemsRouter = router;
