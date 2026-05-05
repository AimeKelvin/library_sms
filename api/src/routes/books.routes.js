import {getAllBooks, AddBook , deleteBook, updateBook} from "../controllers/books.controller.js"
import Router from "express"

let router = Router()

router.get("/", getAllBooks)
router.post("/", AddBook)
router.put("/:id", updateBook)
router.delete("/:id", deleteBook)

export default router