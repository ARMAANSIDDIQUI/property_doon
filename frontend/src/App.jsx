import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Toaster } from 'react-hot-toast';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Selection from './pages/Selection';
import Login from './pages/Login';
import OwnerRegister from './pages/OwnerRegister';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import UserDashboard from './pages/UserDashboard';

const PageLayout = () => {
  return (
    <div className="p-4 md:p-8 max-w-7xl w-full mx-auto pt-32 md:pt-36">
      <Outlet />
    </div>
  );
};

function App() {
  const { isAuthenticated } = useSelector(state => state.auth);

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <Router>
      <ScrollToTop />
      <Toaster position="top-center" reverseOrder={false} />
      <div className="min-h-screen flex flex-col bg-[#f5f7f9] text-text font-sans relative overflow-hidden">
        
        {/* Global 21st.dev style Animated Background Blobs */}
        <div className="fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary/20 blur-[120px] mix-blend-multiply animate-pulse pointer-events-none z-0"></div>
        <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-400/20 blur-[150px] mix-blend-multiply animate-pulse pointer-events-none z-0" style={{ animationDelay: '2s' }}></div>
        <div className="fixed top-[20%] right-[10%] w-[30vw] h-[30vw] rounded-full bg-blue-400/10 blur-[100px] mix-blend-multiply pointer-events-none z-0"></div>

        {/* 21st.dev Style Floating Glassmorphic Navbar */}
        <div className="fixed top-4 left-0 right-0 z-[100] px-4 pointer-events-none flex justify-center">
          <header className="pointer-events-auto w-full max-w-6xl px-6 py-2.5 bg-white/60 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white/80 rounded-full flex items-center justify-between transition-all duration-300 hover:bg-white/70">
            <Link to="/" className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-500 tracking-tight flex items-center gap-2">
               <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-gradient-to-tr from-primary to-emerald-400 shadow-md"></div>
               StudentStays.
            </Link>
            <nav className="hidden md:flex gap-8 items-center font-bold text-sm bg-gray-100/50 px-6 py-2 rounded-full border border-gray-200/50 backdrop-blur-sm">
              <Link to="/" className="text-gray-600 hover:text-primary transition-all hover:scale-105">Home</Link>
              <Link to="/properties" className="text-gray-600 hover:text-primary transition-all hover:scale-105">Find Stays</Link>
              <Link to="/selection" className="text-gray-600 hover:text-primary transition-all hover:scale-105">My Selection</Link>
              {isAuthenticated && <Link to="/admin" className="text-gray-600 hover:text-primary transition-all hover:scale-105">Dashboard</Link>}
            </nav>
            <div className="flex gap-4 items-center">
              <Link to="/register-owner" className="hidden lg:inline-block text-sm font-bold text-gray-600 hover:text-primary transition-colors px-2">List Property</Link>
              {isAuthenticated ? (
                 <Link to="/dashboard" className="bg-primary text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-[0_4px_15px_rgba(4,120,87,0.3)] hover:shadow-[0_6px_20px_rgba(4,120,87,0.4)] transition-all hover:-translate-y-0.5">Dashboard</Link>
              ) : (
                 <Link to="/login" className="bg-gradient-to-r from-primary to-emerald-500 text-white text-sm font-bold px-7 py-2.5 rounded-full shadow-[0_4px_15px_rgba(4,120,87,0.3)] hover:shadow-[0_8px_25px_rgba(4,120,87,0.4)] transition-all hover:-translate-y-0.5">Student Login</Link>
              )}
            </div>
          </header>
        </div>

        <main className="flex-1 w-full flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            
            <Route element={<PageLayout />}>
              <Route path="/properties" element={<Properties />} />
              <Route path="/property/:slug" element={<PropertyDetail />} />
              <Route path="/selection" element={<Selection />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register-owner" element={<OwnerRegister />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/dashboard" element={<UserDashboard />} />
            </Route>
          </Routes>
        </main>
        
        <footer className="w-full mt-auto bg-white/60 backdrop-blur-xl border-t border-white shadow-[0_-8px_40px_rgb(0,0,0,0.02)] p-10 md:p-12 z-10 relative overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-primary/10 rounded-full blur-[100px] -z-10 mix-blend-multiply pointer-events-none"></div>
            <div>
               <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-500 tracking-tight flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-primary to-emerald-400 shadow-sm"></div>
                  StudentStays.
               </h3>
               <p className="text-gray-600 font-medium leading-relaxed max-w-sm">Trusted advisory and curated matchmaking for premium, verified student properties across Dehradun.</p>
            </div>
            <div className="flex flex-col gap-3 font-bold md:pl-10 relative z-10">
               <span className="text-xs tracking-widest text-primary uppercase mb-2">Explore Links</span>
               <Link to="/properties" className="text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-emerald-400/50"></span> Browse Properties</Link>
               <Link to="/about" className="text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-blue-400/50"></span> About Us</Link>
               <Link to="/contact" className="text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-400/50"></span> Contact Support</Link>
            </div>
            <div className="flex flex-col justify-end items-start md:items-end relative z-10">
              <div className="bg-white/80 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-gray-100 shadow-sm mb-5">
                 <span className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-500 uppercase tracking-widest">Platform v2.0 UI</span>
              </div>
              <p className="text-sm font-bold text-gray-400">© 2026 StudentStays Dehradun.</p>
            </div>
          </div>
        </footer>
        <ScrollToTopButton />
      </div>
    </Router>
    </GoogleOAuthProvider>
  );
}

export default App;
