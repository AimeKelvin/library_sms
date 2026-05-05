import db from "../config/db.js"

let getAllMembers = (req,res) => {
    db.query("SELECT * FROM members", (err, result)=>{
        if(err) res.status(500).json(err)
        res.status(200).json(result)
    })
}

let addMember = (req,res) => {
let { name, email, phone } = req.body

db.query("INSERT INTO members (name, email, phone) VALUES (?, ?, ?)", [name, email, phone], (err, result)=>{
     if(err) res.status(500).json(err)
     res.status(200).json({
    message: `${name} was registered as a member successfully`
    })
})
}


export {getAllMembers,addMember }