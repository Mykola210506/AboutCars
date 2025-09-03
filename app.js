"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = require("mongoose");
const config_1 = require("./config");
const Items_1 = require("./router/Items");
const RouterCom_1 = require("./router/RouterCom");
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
(0, mongoose_1.connect)(config_1.MONGO)
    .then(() => console.log("Підключено до БД"))
    .catch((err) => {
    console.log('Помилка підключення до БД' + err);
});
app.use((0, cors_1.default)());
app.use(express_1.default.urlencoded({ extended: false }));
app.use(express_1.default.json());
app.use('/api/list-items', Items_1.ItemsRouter);
app.use('/comments', RouterCom_1.CommentsRouter);
app.get('/', (req, res) => {
    res.send("OK");
});
app.listen(config_1.PORT, () => {
    console.log(`Server is started on ${config_1.PORT} port`);
});
