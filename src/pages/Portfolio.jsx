import { motion } from "framer-motion";

export default function Portfolio() {
  const gallery = [
    { emoji: "😁", label: "Smile Makeover" },
    { emoji: "🦷", label: "Dental Implants" },
    { emoji: "✨", label: "Teeth Whitening" },
    { emoji: "👑", label: "Dental Crowns" },
    { emoji: "🪥", label: "Professional Cleaning" },
    { emoji: "😃", label: "New Smile" },
  ];

  return (
    <div className="pt-20">
      <section className="py-20 bg-primary-600 text-white">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Gallery</h1>
          <p className="text-xl opacity-90">Before and after transformations</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="aspect-square bg-gray-100 rounded-xl overflow-hidden flex flex-col items-center justify-center hover:shadow-lg transition"
              >
                <div className="text-6xl mb-4">{item.emoji}</div>
                <p className="text-gray-600 font-medium">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
