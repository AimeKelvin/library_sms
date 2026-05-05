import express from "express"
import cors from "cors"
import db from "./config/db.js"
import authorRoutes from "./routes/authors.routes.js"
import memberRoutes from "./routes/members.routes.js"
import booksRoutes from "./routes/books.routes.js"
import borrowingsRoutes from "./routes/borrowings.routes.js"
import categoryRoutes from "./routes/category.routes.js"

let app = express()

let PORT = 1000

app.use(express.json())
app.use(cors())
app.use("/authors", authorRoutes)
app.use("/members", memberRoutes)
app.use("/borrowings", borrowingsRoutes)
app.use("/categories", categoryRoutes)
app.use("/books", booksRoutes)

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`)
})