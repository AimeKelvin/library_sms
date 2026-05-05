import db from "../config/db.js"

let getAllAuthors = (req,res) => {
    db.query("SELECT * FROM authors", (err, result)=>{
        if(err) res.status(500).json(err)
        res.status(200).json(result)
    })
}

let addAuthor = (req,res) => {
let { name } = req.body

db.query("INSERT INTO authors (name) VALUES (?)", [name], (err, result)=>{
     if(err) res.status(500).json(err)
     res.status(200).json({
    message: `${name} was registered successfully`
    })
})
}


export {getAllAuthors,addAuthor }