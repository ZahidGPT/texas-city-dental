import { Link } from "react-router-dom"; 
import { motion } from "framer-motion";
import { Phone, Calendar, Shield, Award, Users, Star } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-600 to-primary-800 pt-20">
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80)", backgroundSize: "cover", backgroundPosition: "center" }} />
        
        <div className="container relative z-10 text-white">
          <motion.div initial={{opacity: 0, y: 30}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}}>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Your Smile, Our Priority</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">Professional dental care for the whole family in Texas City</p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <Link to="/contact" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8">Book Appointment</Link>
              <a href="tel:+14094192222" className="btn border-2 border-white hover:bg-white hover:text-primary-600 flex items-center gap-2">
                <Phone className="w-5 h-5" /> (409) 419-2222
              </a>
            </div>
            
            <div className="flex flex-wrap gap-8 text-center">
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                <div className="text-4xl font-bold">4.8★</div>
                <div className="opacity-80">Rating</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                <div className="text-4xl font-bold">720+</div>
                <div className="opacity-80">Reviews</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
                <div className="text-4xl font-bold">15+</div>
                <div className="opacity-80">Years</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50"> <div className="container">
        <h2 className="section-title text-center">Our Services</h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Comprehensive dental care for patients of all ages</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "🦷", title: "General Dentistry", desc: "Cleanings, fillings, and preventive care" },
            { icon: "✨", title: "Teeth Whitening", desc: "Professional whitening for a brighter smile" },
            { icon: "👑", title: "Dental Crowns", desc: "Custom crowns to restore your teeth" },
          ].map((s, i) => (
            <motion.div key={i} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{delay: i * 0.1}} viewport={{once: true}} className="card text-center">
              <div className="text-5xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12"> <Link to="/services" className="btn btn-primary">View All Services</Link> </div>
      </div> </section>

      {/* Why Us */}
      <section className="py-20"> <div className="container">
        <h2 className="section-title text-center">Why Choose Us</h2>
        
        <div className="grid md:grid-cols-4 gap-8 mt-12">
          {[
            { icon: Award, title: "Experienced Team", desc: "15+ years of expertise" },
            { icon: Shield, title: "Insurance Accepted", desc: "Most major plans welcome" },
            { icon: Calendar, title: "Flexible Hours", desc: "Same-day appointments" },
            { icon: Users, title: "Family Friendly", desc: "Care for all ages" },
          ].map((item, i) => (
            <motion.div key={i} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{delay: i * 0.1}} viewport={{once: true}} className="text-center p-6">
              <item.icon className="w-12 h-12 mx-auto mb-4 text-primary-500" />
              <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div> </section>

      {/* CTA */}
      <section className="py-20 bg-primary-600 text-white text-center">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Smile?</h2>
          <p className="text-xl mb-8 opacity-90">Schedule your appointment today</p>
          <Link to="/contact" className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-10">Book Now</Link>
        </div>
      </section>
    </div>
  );
}
