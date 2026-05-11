import { useEffect, useState } from "react";

function App() {
let [books, setBooks] = useState([])
let [authors, setAuthors] = useState([])
let [categories, setCategories] = useState([])
let [cover_urll, set_cover_url] = useState("")
let [title, set_title] = useState("")
let [author_id, set_author_id] = useState("")
let [category_id, set_category_id] = useState("")
let [published_year, set_published_year] = useState("")
let [available_copies, set_available_copies] = useState("")




let fetchAuthors = async () => {
try{
  let response = await fetch("http://localhost:1000/authors")
  let data = await response.json()
  console.log(data)
  setAuthors(data)
}catch(err){
  console.log(err)
}
}

let fetchBooks = async () => {
try{
  let response = await fetch("http://localhost:1000/books")
  let data = await response.json()
  console.log(data)
  setBooks(data)
}catch(err){
  console.log(err)
}
}

let fetchCategories = async () => {
  try{
  let response = await fetch("http://localhost:1000/categories")
  let data = await response.json()
  console.log(data)
  setCategories(data)
}catch(err){
  console.log(err)
}
}

let handleCreate = async (e) => {
  e.preventDefault()
  try{

    let data = {title, author_id, category_id, published_year, available_copies, cover_urll}
  let response =  await fetch("http://localhost:1000/books", { 
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  console.log(response)
  fetchBooks()
  }catch(err){
    console.log(err)
  }
}



useEffect(()=>{
fetchBooks()
fetchAuthors()
fetchCategories()
}, [])



  
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold">
          Books
        </h1>

        {/* FORM */}
        <form className="mb-6 rounded bg-white p-4 shadow" onSubmit={handleCreate}>
          <div className="mb-4">
            <label className="mb-1 block">
              Title
            </label>

            <input
              type="text"
              placeholder="Book title"
              onChange={(e)=> set_title(e.target.value)}
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1 block">
              Author
            </label>

            <select
              onChange={(e)=>set_author_id(e.target.value)}
              value = {author_id}
              className="w-full rounded border p-2"
            >
              <option value="">
                Select author
              </option>
              {authors.map(author => (
                <option value={author.author_id} key={author.author_id}>
                {author.name}
              </option>
              ))}
            </select>

          </div>

          <div className="mb-4">
            <label className="mb-1 block">
              Category
            </label>

            <select
              onChange={(e)=>set_category_id(e.target.value)}
              value = {category_id}
              className="w-full rounded border p-2"
            >
              <option value="" >
                Select category
              </option>
              {categories.map(category => (
                <option value={category.category_id} key={category.category_id}>
                {category.name}
              </option>
              ))}
            </select>

          </div>

            <div className="mb-4">
            <label className="mb-1 block">
              Published year
            </label>

            <input
              type="text"
              placeholder="Publish year"
              onChange={(e)=> set_published_year(e.target.value)}
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1 block">
              Availbale copies
            </label>

            <input
              type="text"
              placeholder="Available copies"
              onChange={(e)=> set_available_copies(e.target.value)}
              className="w-full rounded border p-2"
            />
          </div>

           <div className="mb-4">
            <label className="mb-1 block">
              Cover
            </label>

            <input
              type="text"
              placeholder="Cover url"
              onChange={(e)=> set_cover_url(e.target.value)}
              className="w-full rounded border p-2"
            />
          </div>


          <button className="rounded bg-black px-4 py-2 text-white" type="submit">
            Add Book
          </button>
        </form>

        {/* TABLE */}
        <table className="w-full bg-white shadow border">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-3 text-left">Cover</th>
                <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Author</th>
              <th className="p-3 text-left">category</th> 
              <th className="p-3 text-left">publication year</th>
              <th className="p-3 text-left">Available copies</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
          {books.map(book => {
            let author = authors.find(
              author => author.author_id === book.author_id
            )

            let category = categories.find(
              category => category.category_id === book.category_id
            )
            return (
            
              <tr className="border" key = {book.book_id}>
                <td className="p-3">
                  <img src = {book.cover_urll} />
                  </td>
              <td className="p-3">{book.book_id}</td>
              <td className="p-3">{book.title}</td>
         <td className="p-3">{author ? author.name : "Unknown"}</td>
              <td className="p-3">{category ? category.name : "Unkown"}</td>
               <td className="p-3">{book.published_year}</td>
                <td className="p-3">{book.available_copies}</td>

              <td className="p-3">
                <button className="rounded bg-red-500 px-3 py-1 text-white">
                  Delete
                </button>
              </td>
            </tr>
          )
          })}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default App;