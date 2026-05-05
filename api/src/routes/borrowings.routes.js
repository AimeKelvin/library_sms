import Router from "express"
import  {getAllRecords,addRecord } from "../controllers/borrowings.controller.js"

let router = Router()

router.get("/", getAllRecords)
router.post("/", addRecord)

export default router
