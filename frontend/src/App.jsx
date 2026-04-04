import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Login from './pages/Login';
import OwnerRegister from './pages/OwnerRegister';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import UserDashboard from './pages/UserDashboard';

function App() {
  const { isAuthenticated } = useSelector(state => state.auth);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background text-text font-sans">
        <header className="p-5 md:px-10 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 flex items-center justify-between sticky top-0 z-50">
          <Link to="/" className="text-2xl font-black text-primary tracking-tight">StudentStays.</Link>
          <nav className="hidden md:flex gap-8 items-center font-medium">
            <Link to="/" className="text-gray-600 hover:text-primary transition-colors">Home</Link>
            <Link to="/properties" className="text-gray-600 hover:text-primary transition-colors">Stays</Link>
            <Link to="/about" className="text-gray-600 hover:text-primary transition-colors">About</Link>
            <Link to="/contact" className="text-gray-600 hover:text-primary transition-colors">Contact</Link>
            {isAuthenticated && <Link to="/dashboard" className="text-gray-600 hover:text-primary transition-colors">Dashboard</Link>}
          </nav>
          <div className="flex gap-4 items-center">
            <Link to="/register-owner" className="btn-secondary hidden lg:inline-block text-sm px-4 py-2">List Property</Link>
            {isAuthenticated ? (
               <Link to="/dashboard" className="btn-primary text-sm px-5 py-2">Dashboard</Link>
            ) : (
               <Link to="/login" className="btn-primary text-sm px-6 py-2 shadow-md hover:shadow-lg">Student Login</Link>
            )}
          </div>
        </header>

        <main className="p-4 md:p-8 flex-1 max-w-7xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/property/:id" element={<PropertyDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register-owner" element={<OwnerRegister />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dashboard" element={<UserDashboard />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-gray-200 mt-auto py-10 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
             <h3 className="text-xl font-bold text-primary mb-4">StudentStays.</h3>
             <p className="text-gray-500 text-sm">Hassle-free verified PG & Hostel hunting for college students across Dehradun.</p>
          </div>
          <div className="flex flex-col gap-2">
             <Link to="/properties" className="text-gray-500 hover:text-primary">Browse Properties</Link>
             <Link to="/about" className="text-gray-500 hover:text-primary">About Us</Link>
             <Link to="/contact" className="text-gray-500 hover:text-primary">Contact Support</Link>
          </div>
          <div>
            <p className="text-sm text-gray-400">© 2026 StudentStays Dehradun. Concept UI.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
