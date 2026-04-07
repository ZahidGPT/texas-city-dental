import { Link } from "react-router-dom";
import { Briefcase, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16"> <div className="container">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-2xl mb-4">
            <Briefcase className="w-8 h-8 text-primary-500" />
            <span>Texas City Dental</span>
          </Link>
          <p className="text-gray-400">Your trusted dental care provider in Texas City. We create beautiful smiles!</p>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-primary-500">Home</Link></li>
            <li><Link to="/services" className="hover:text-primary-500">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-primary-500">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-primary-500">About</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-4">Services</h4>
          <ul className="space-y-2 text-gray-400">
            <li>General Dentistry</li>
            <li>Teeth Cleaning</li>
            <li>Dental Crowns</li>
            <li>Teeth Whitening</li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-lg mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" />34 Palmer Hwy, Texas City, TX</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" />(409) 419-22-22</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" />info@texascitydental.com</li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
        <p>&copy; 2026 Texas City Dental. All rights reserved.</p>
      </div>
    </div>
  </footer>
  );
}
