import { useState } from "react";
import { Link } from "react-router-dom";
function Home() {
  const [borrowedBooks, setBorrowedBooks] = useState(0);

  return (
    <main className="min-h-screen bg-[#F8F7F5] px-6 py-8 text-[#222222]">
        <nav className="mb-8 flex gap-4">
            <Link to="/">Home</Link>
            <Link to="/books">Books</Link>
            <Link to="/members">Members</Link>
            <Link to="/borrowings">Borrowings</Link>
            <Link to="/reports">Reports</Link>
            <Link to="/login">Login</Link>
      </nav>
      <section className="mx-auto flex min-h-[calc(100vh-64px)] max-w-5xl flex-col justify-center">
        <div className="mb-10">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-2xl text-white">
            📚
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
          My  Library System
          </p>

          <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
            Manage books and borrowings easily.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-600">
            A simple system for tracking books, members, issued books, and
            returns.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Books", "Add and organize library books."],
            ["Members", "Register people who borrow books."],
            ["Borrowings", "Track issued and returned books."],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-black/10 bg-white p-5"
            >
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{text}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setBorrowedBooks((count) => count + 1)}
          className="mt-6 w-fit rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white"
        >
          Borrowed books: {borrowedBooks}
        </button>
      </section>
    </main>
  );
}

export default Home;