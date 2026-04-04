import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import PropertyDetail from './pages/PropertyDetail';
import Login from './pages/Login';
import OwnerRegister from './pages/OwnerRegister';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-text font-sans">
        <header className="p-6 bg-white shadow-sm flex items-center justify-between sticky top-0 z-50">
          <Link to="/" className="text-2xl font-bold text-primary tracking-tight">StudentStays</Link>
          <nav className="flex gap-4 items-center">
            <Link to="/register-owner" className="btn-secondary hidden sm:inline-block">List Property</Link>
            <Link to="/admin" className="text-gray-500 hover:text-primary transition-colors text-sm">Admin</Link>
            <Link to="/login" className="btn-primary">Login</Link>
          </nav>
        </header>

        <main className="p-4 md:p-8 max-w-7xl mx-auto min-h-[80vh]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register-owner" element={<OwnerRegister />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-gray-200 mt-12 py-8 text-center text-gray-500">
          <p>© 2026 StudentStays Dehradun. Concept UI for minimal hostel discovery.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
