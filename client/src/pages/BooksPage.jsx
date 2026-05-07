function App() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-3xl font-bold">
          Books
        </h1>

        {/* FORM */}
        <form className="mb-6 rounded bg-white p-4 shadow">
          <div className="mb-4">
            <label className="mb-1 block">
              Title
            </label>

            <input
              type="text"
              placeholder="Book title"
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1 block">
              Author
            </label>

            <input
              type="text"
              placeholder="Author name"
              className="w-full rounded border p-2"
            />
          </div>

          <button className="rounded bg-black px-4 py-2 text-white">
            Add Book
          </button>
        </form>

        {/* TABLE */}
        <table className="w-full bg-white shadow">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Author</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3">1</td>
              <td className="p-3">Atomic Habits</td>
              <td className="p-3">James Clear</td>

              <td className="p-3">
                <button className="rounded bg-red-500 px-3 py-1 text-white">
                  Delete
                </button>
              </td>
            </tr>

            <tr className="border-b">
              <td className="p-3">2</td>
              <td className="p-3">Clean Code</td>
              <td className="p-3">Robert Martin</td>

              <td className="p-3">
                <button className="rounded bg-red-500 px-3 py-1 text-white">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default App;