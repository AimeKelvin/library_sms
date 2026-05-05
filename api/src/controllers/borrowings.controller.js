import db from "../config/db.js"

let getAllRecords = (req,res) => {
    db.query("SELECT * FROM borrowings", (err, result)=>{
        if(err) res.status(500).json(err)
        res.status(200).json(result)
    })
}

let addRecord = (req,res) => {
let { book_id, member_id, borrowed_at, due_date, returned_at  } = req.body

db.query("INSERT INTO borrowings (book_id, member_id, borrowed_at, due_date, returned_at ) VALUES (?, ?, ?, ?, ?)", [book_id, member_id, borrowed_at, due_date, returned_at ], (err, result)=>{
     if(err) res.status(500).json(err)
     res.status(200).json({
    message: `Borrowing recorded successfully`
    })
})
}


export {getAllRecords,addRecord }