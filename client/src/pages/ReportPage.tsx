function App() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold">Reports</h1>

        {/* CARDS */}
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded bg-white p-4 shadow">
            <p className="text-sm text-gray-500">Total Books</p>
            <h2 className="text-3xl font-bold">120</h2>
          </div>

          <div className="rounded bg-white p-4 shadow">
            <p className="text-sm text-gray-500">Borrowed Books</p>
            <h2 className="text-3xl font-bold">32</h2>
          </div>

          <div className="rounded bg-white p-4 shadow">
            <p className="text-sm text-gray-500">Members</p>
            <h2 className="text-3xl font-bold">45</h2>
          </div>
        </div>

        {/* TABLE */}
        <table className="w-full bg-white shadow">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Book</th>
              <th className="p-3 text-left">Borrower</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3">1</td>
              <td className="p-3">Atomic Habits</td>
              <td className="p-3">John Doe</td>
              <td className="p-3">Borrowed</td>
            </tr>

            <tr className="border-b">
              <td className="p-3">2</td>
              <td className="p-3">Clean Code</td>
              <td className="p-3">Jane Smith</td>
              <td className="p-3">Returned</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default App;