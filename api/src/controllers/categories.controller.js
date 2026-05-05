import db from "../config/db.js"


let getCategories = (req,res) => {
    db.query("SELECT * FROM categories",  (err, result)=>{
        if(err) res.status(500).json(err)
        res.status(200).json(result)
    })
}

let AddCategory = (req,res) => {
    let { name } = req.body
    db.query("INSERT INTO categories (name) VALUES (?)", [name],  (err, result)=>{
        if(err) res.status(500).json(err)
        res.status(200).json({
    message: "Category added successfully"
        })
    }) 
}


export {AddCategory, getCategories}