import Router from "express"
import {getAllAuthors,addAuthor } from "../controllers/authors.controller.js"

let router = Router()

router.get("/", getAllAuthors)
router.post("/", addAuthor)

export default router
