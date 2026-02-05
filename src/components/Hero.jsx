import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-10 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10">
        
        {/* PROFILE IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative rounded-full p-1
                       bg-gradient-to-br from-blue-500 to-purple-600"
          >
            <img
                src="/profile.jpg"
                alt="Palagiri Jitendra Reddy"
                className="w-80 h-80 rounded-full
                          object-cover object-top
                          scale-110
                          bg-[#020617]"
              />

          </motion.div>
        </motion.div>

        {/* TEXT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-3">
            PALAGIRI JITENDRA  REDDY
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-blue-400 text-lg mb-6"
          >
            Aspiring Software Engineer • AIML Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-gray-300 leading-relaxed max-w-xl"
          >
            Computer Science graduate passionate about building interactive,
            scalable, and data-driven applications. Experienced in Python,
            Machine Learning, and modern web technologies, with a strong
            interest in solving real-world problems through clean code and
            smart design.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
