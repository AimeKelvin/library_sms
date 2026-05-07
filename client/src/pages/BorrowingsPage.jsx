function App() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold">
          Borrowings
        </h1>

        {/* FORM */}
        <form className="mb-6 rounded bg-white p-4 shadow">
          <div className="mb-4">
            <label className="mb-1 block">
              Book Title
            </label>

            <input
              type="text"
              placeholder="Atomic Habits"
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1 block">
              Borrower Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1 block">
              Borrow Date
            </label>

            <input
              type="date"
              className="w-full rounded border p-2"
            />
          </div>

          <button className="rounded bg-black px-4 py-2 text-white">
            Add Borrowing
          </button>
        </form>

        {/* TABLE */}
        <table className="w-full bg-white shadow">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Book</th>
              <th className="p-3 text-left">Borrower</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3">1</td>
              <td className="p-3">Atomic Habits</td>
              <td className="p-3">John Doe</td>
              <td className="p-3">2026-05-07</td>

              <td className="p-3">
                <button className="rounded bg-red-500 px-3 py-1 text-white">
                  Delete
                </button>
              </td>
            </tr>

            <tr className="border-b">
              <td className="p-3">2</td>
              <td className="p-3">Clean Code</td>
              <td className="p-3">Jane Smith</td>
              <td className="p-3">2026-05-05</td>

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