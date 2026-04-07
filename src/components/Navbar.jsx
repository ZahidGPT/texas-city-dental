import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Briefcase } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handle);
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isHome && !scrolled ? "bg-transparent text-white" : "bg-white/95 backdrop-blur shadow-sm text-gray-900"
    }`}>
      <div className="container">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <Briefcase className="w-8 h-8 text-primary-500" />
            <span>Texas City Dental</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-primary-500 transition">Home</Link>
            <Link to="/services" className="hover:text-primary-500 transition">Services</Link>
            <Link to="/portfolio" className="hover:text-primary-500 transition">Gallery</Link>
            <Link to="/about" className="hover:text-primary-500 transition">About</Link>
            <Link to="/contact" className="btn btn-primary">Book Now</Link>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden">
            {mobileOpen ? <X /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      {mobileOpen && (
        <div className="md:hidden bg-white text-gray-900 p-4 shadow-lg">
          <Link to="/" onClick={() => setMobileOpen(false)} className="block py-2">Home</Link>
          <Link to="/services" onClick={() => setMobileOpen(false)} className="block py-2">Services</Link>
          <Link to="/portfolio" onClick={() => setMobileOpen(false)} className="block py-2">Gallery</Link>
          <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-2">About</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-2 text-primary-600 font-semibold">Book Now</Link>
        </div>
      )}
    </nav>
  );
}
