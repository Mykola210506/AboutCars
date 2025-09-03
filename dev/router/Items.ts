import { Router } from "express";
import { Item } from "../models/listItems";

const router = Router()

router.post('/', async (req, res) => {
    try {
    const newItem = new Item(req.query)
    const result = await newItem.save()
    if(!result) throw new Error("Error")
    res.status(200).send("OK")
    } catch(err) {
        console.log(err)
        res.status(500)
    }
})

router.get("/", async (req, res) => {
    try{
        const getItems = await Item.find()
        if(!getItems) throw new Error("Error")
            res.status(200).send(getItems)
    }catch(err){
        console.log(err)
        res.status(500)
    }
})

router.put("/:id", async (req, res) => {
    try{
        const result = await Item.updateOne({"_id": req.params.id}, {$set: req.query})
        if(!result) throw new Error("Error")
            res.status(200).send(result)
    }catch(err){
        console.log(err)
        res.status(500)
    }
})

router.delete("/:id", async (req, res) => {
    try{
        const result = await Item.deleteOne({"_id": req.params.id})
        if(!result) throw new Error("Error")
            res.status(200).send(result)
    }catch(err){
        console.log(err)
        res.status(500)
    }
})

export const ItemsRouter = router