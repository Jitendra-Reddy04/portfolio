import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section id="resume" className="px-10 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto bg-white/10 dark:bg-white/5 
                   backdrop-blur-md rounded-2xl p-8 text-center"
      >
        <h2 className="text-3xl font-bold mb-4">Resume</h2>

        <p className="text-gray-200 dark:text-gray-300 mb-6">
          View or download my resume for a detailed overview of my education,
          technical skills, projects, and internship experience.
        </p>

        <h3 className="text-xl font-semibold mb-6 text-blue-300">
          Palagiri Jitendra Reddy
        </h3>

        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black px-6 py-3 rounded-xl 
                       font-semibold hover:scale-105 transition"
          >
            View Resume
          </a>

          <a
            href="/resume.pdf"
            download
            className="border px-6 py-3 rounded-xl 
                       hover:bg-white hover:text-black transition"
          >
            Download Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
