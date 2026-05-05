import Router from "express"
import {AddCategory, getCategories}from "../controllers/categories.controller.js"

let router = Router()

router.get("/", getCategories)
router.post("/", AddCategory)

export default router
