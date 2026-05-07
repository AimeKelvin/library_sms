function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-sm rounded bg-white p-6 shadow">
        <h1 className="mb-6 text-3xl font-bold">
          Login
        </h1>

        <form>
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

          <div className="mb-5">
            <label className="mb-1 block">
              Password
            </label>

            <input
              type="password"
              placeholder="********"
              className="w-full rounded border p-2"
            />
          </div>

          <button className="w-full rounded bg-black py-2 text-white">
            Login
          </button>
        </form>
      </div>
    </main>
  );
}

export default App;