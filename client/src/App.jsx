import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import MembersPage from "./pages/MembersPage";
import BorrowingsPage from "./pages/BorrowingsPage";
import ReportPage from "./pages/ReportPage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <main className="min-h-screen bg-[#F8F7F5] p-6 text-[#222222]">
      <nav className="mb-8 flex gap-4">
            <Link to="/">Home</Link>
            <Link to="/books">Books</Link>
            <Link to="/members">Members</Link>
            <Link to="/borrowings">Borrowings</Link>
            <Link to="/reports">Reports</Link>
            <Link to="/login">Login</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/borrowings" element={<BorrowingsPage />} />
        <Route path="/reports" element={<ReportPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </main>
  );
}

export default App;