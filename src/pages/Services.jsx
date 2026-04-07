import { motion } from "framer-motion";

export default function Services() {
  const services = [
    { icon: "🦷", title: "General Dentistry", desc: "Comprehensive oral examinations, professional cleanings, and preventive care to keep your smile healthy." },
    { icon: "🦷", title: "Teeth Cleaning", desc: "Professional dental cleanings to remove plaque and tartar buildup, leaving your teeth sparkling clean." },
    { icon: "✨", title: "Teeth Whitening", desc: "Professional whitening treatments that can dramatically brighten your smile in just one visit." },
    { icon: "👑", title: "Dental Crowns", desc: "Custom-made crowns to restore damaged teeth and protect your natural smile." },
    { icon: "🦷", title: "Dental Fillings", desc: "Tooth-colored composite fillings that blend seamlessly with your natural teeth." },
    { icon: "🦷", title: "Root Canal", desc: "Gentle and effective root canal treatment to save severely infected teeth." },
    { icon: "🦷", title: "Extractions", desc: "Safe and comfortable tooth removal when necessary, with personalized aftercare." },
    { icon: "🦷", title: "Emergency Care", desc: "Same-day appointments for dental emergencies. We are here when you need us most." },
  ];

  return (
    <div className="pt-20">
      <section className="py-20 bg-primary-600 text-white"> <div className="container text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
        <p className="text-xl opacity-90">Comprehensive dental care for the whole family</p>
      </div> </section>

      <section className="py-20"> <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div key={i} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} transition={{delay: i * 0.05}} viewport={{once: true}} className="card"> <div className="text-5xl mb-4">{s.icon}</div> <h3 className="text-xl font-semibold mb-2">{s.title}</h3> <p className="text-gray-600">{s.desc}</p> </motion.div>
          ))}
        </div>
      </div> </section>

      <section className="py-20 bg-gray-50 text-center"> <div className="container">
        <h2 className="text-3xl font-bold mb-6">Need Something Else?</h2> <p className="text-xl text-gray-600 mb-8">Contact us to discuss your specific dental needs</p> <a href="/contact" className="btn btn-primary">Contact Us</a>
      </div> </section>
    </div>
  );
}
