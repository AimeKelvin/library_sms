import { useState } from "react";

function App() {

  let [name, setName ] = useState("")
  let [email, setEmail ] = useState("")
  let [phone, setPhone ] = useState("")
   
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold">
          Members
        </h1>

        {/* FORM */}
        <form className="mb-6 rounded bg-white p-4 shadow">
          <div className="mb-4">
            <label className="mb-1 block">
              Full Name
            </label>

            <input
              type="text"
              placeholder="John Doe"
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1 block">
              Email
            </label>

            <input
              type="email"
              placeholder="john@email.com"
              className="w-full rounded border p-2"
            />
          </div>

          <div className="mb-4">
            <label className="mb-1 block">
              Phone
            </label>

            <input
              type="text"
              placeholder="+250..."
              className="w-full rounded border p-2"
            />
          </div>

          <button className="rounded bg-black px-4 py-2 text-white">
            Add Member
          </button>
        </form>

        {/* TABLE */}
        <table className="w-full bg-white shadow">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3">1</td>
              <td className="p-3">John Doe</td>
              <td className="p-3">john@email.com</td>
              <td className="p-3">+250788000000</td>

              <td className="p-3">
                <button className="rounded bg-red-500 px-3 py-1 text-white">
                  Delete
                </button>
              </td>
            </tr>

            <tr className="border-b">
              <td className="p-3">2</td>
              <td className="p-3">Jane Smith</td>
              <td className="p-3">jane@email.com</td>
              <td className="p-3">+250799000000</td>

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