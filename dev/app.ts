import express, { Application, Request, Response } from "express"
import { connect } from "mongoose"
import { MONGO, PORT } from "./config"
import { ItemsRouter } from "./router/Items"
import { CommentsRouter } from "./router/RouterCom"

import cors from 'cors'


const app: Application = express()

connect(MONGO)
.then(() => console.log("Підключено до БД"))
.catch((err) => {
    console.log('Помилка підключення до БД' + err)
})
app.use(cors())
app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use('/api/list-items', ItemsRouter)
app.use('/comments', CommentsRouter)
app.get('/', (req, res) => {
    res.send("OK")
})

app.listen(PORT, () => {
    console.log(`Server is started on ${PORT} port`)
})

