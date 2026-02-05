import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="px-10 py-16 relative">
      {/* Timeline vertical line */}
      <div className="absolute left-1/2 top-0 h-full w-px 
                      bg-gradient-to-b from-transparent 
                      via-blue-500/40 to-transparent 
                      hidden md:block"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto relative"
      >
        <h2 className="text-3xl font-bold mb-10 text-center">
          Education
        </h2>

        <div
          className="relative bg-white/10 dark:bg-white/5
                     backdrop-blur-md rounded-2xl p-8
                     border border-white/20
                     hover:-translate-y-2
                     hover:shadow-[0_20px_50px_rgba(59,130,246,0.35)]
                     transition-all duration-300"
        >
          {/* Timeline dot */}
          <span className="hidden md:block absolute -left-10 top-10
                           w-4 h-4 rounded-full
                           bg-blue-500 shadow-lg"></span>

          <h3 className="text-xl font-semibold mb-2">
            Bachelor of Technology (B.Tech) – Computer Science & Engineering
          </h3>

          <p className="text-blue-400 font-medium mb-1">
            Srinivasa Institute of Technology and Science
          </p>

          <p className="text-gray-300 mb-2 flex items-center gap-2">
            📍 Kadapa, Andhra Pradesh, India
          </p>

          <p className="text-gray-400 mb-6">
            2022 – 2026
          </p>

          {/* Interactive Map Button */}
          <a
            href="https://maps.google.com/maps?ll=14.495993,78.847682&z=13&t=m&hl=en&gl=IN&cid=15290700110773296898"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2
                       border px-6 py-2 rounded-xl
                       hover:bg-white hover:text-black
                       transition-all group"
          >
            <span className="transition-transform duration-300
                             group-hover:translate-x-1">
              📍
            </span>
            <span>View College Location on Google Maps</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
