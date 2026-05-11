import { Routes, Route, Link } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/HomePage";
import BooksPage from "./pages/BooksPage";
import MembersPage from "./pages/MembersPage";
import BorrowingsPage from "./pages/BorrowingsPage";
import ReportPage from "./pages/ReportPage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <main className="min-h-screen bg-[#F8F7F5] p-6 text-[#222222]">
    

      <Routes>
        <Route path="/" element={
          <Home />
          } />
  <Route path="/login" element={<LoginPage />} />
        
          <Route path="/books" element={<BooksPage />} />
        <Route path="/members" element={<MembersPage />} />
        <Route path="/borrowings" element={<BorrowingsPage />} />
        <Route path="/reports" element={<ReportPage />} />
      
      
        
      </Routes>
    </main>
  );
}

export default App;