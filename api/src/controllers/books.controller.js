import db from "../config/db.js"

let getAllBooks = (req,res) => {

     db.query("SELECT * FROM books", (err, result)=>{
        if(err) res.status(500).json(err)
        res.status(200).json(result)
    })
}


let AddBook = (req,res) => {
     let {title, author_id, category_id, published_year, available_copies, cover_url} = req.body

    db.query("INSERT INTO books (title, author_id, category_id, published_year, available_copies, cover_urll) VALUES(?,?,?,?,?,?)", [title, author_id, category_id, published_year, available_copies, cover_url] , (err, result)=>{
        if(err) res.status(500).json(err)
        res.status(200).json({
    message: "Book stored successfully"
        })
    })

}
let deleteBook = (req,res) => {
    let id = req.params.id
    db.query("DELETE FROM books WHERE book_id = ?", [id], (err, result)=>{
        if(err) res.status(500).json(err)
        res.status(200).json({message: "Book removed successfully"})
    })
}


let updateBook = (req, res) => {
  const id = req.params.id;

  const {
    title,
    author_id,
    category_id,
    published_year,
    available_copies,
    cover_url
  } = req.body;

  const sql = `
    UPDATE books 
    SET 
      title = ?, 
      author_id = ?, 
      category_id = ?, 
      published_year = ?, 
      available_copies = ?, 
      cover_url = ?
    WHERE book_id = ?
  `;

  db.query(
    sql,
    [
      title,
      author_id,
      category_id,
      published_year,
      available_copies,
      cover_url,
      id
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Book not found" });
      }

      res.status(200).json({ message: "Book updated successfully" });
    }
  );
};

export {getAllBooks,AddBook , deleteBook, updateBook}