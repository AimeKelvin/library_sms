import express from "express"
import cors from "cors"
import db from "./config/db.js"
import authorRoutes from "./routes/authors.routes.js"
import authRoutes from "./routes/auth.routes.js"
import memberRoutes from "./routes/members.routes.js"
import booksRoutes from "./routes/books.routes.js"
import borrowingsRoutes from "./routes/borrowings.routes.js"
import categoryRoutes from "./routes/category.routes.js"
import session from "express-session"

let app = express()

let PORT = 1000

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: 'include' 
}))

app.use(session({
    cookie:{
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60 * 24
    },
    resave: false,
    secret: "123456rewsdfghjkmvcgv2b8ef2fufn289p",
    saveUninitialized: false

}))

app.use("/authors", authorRoutes)
app.use("/auth", authRoutes)
app.use("/members", memberRoutes)
app.use("/borrowings", borrowingsRoutes)
app.use("/categories", categoryRoutes)
app.use("/books", booksRoutes)

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`)
})