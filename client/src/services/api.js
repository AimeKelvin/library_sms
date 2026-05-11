
//BOOKS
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


//AUTHORS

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

export {fetchBooks, fetchAuthors}

