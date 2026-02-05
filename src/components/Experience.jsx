import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="px-10 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-8 text-center">
          Experience
        </h2>

        <div
          className="bg-white/10 dark:bg-white/5
                     backdrop-blur-md rounded-2xl p-6
                     hover:-translate-y-1 hover:shadow-xl
                     transition-all duration-300"
        >
          <h3 className="text-xl font-semibold mb-1">
            AI & Machine Learning Intern
          </h3>

          <p className="text-blue-400 mb-3">
            SmartBridge · Internship
          </p>

          <ul className="text-gray-300 list-disc list-inside space-y-2 mb-4">
            <li>
              Worked on data preprocessing, feature engineering, and exploratory
              data analysis using Python, Pandas, and NumPy.
            </li>
            <li>
              Implemented machine learning models using Scikit-learn and evaluated
              performance using standard metrics.
            </li>
            <li>
              Gained hands-on experience with real-world datasets and ML workflows.
            </li>
          </ul>

          {/* CERTIFICATE LINK */}
          <a
            href="/ai_ml_internship_certificate.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-2 border px-5 py-2 rounded-xl
                       hover:bg-white hover:text-black
                       transition-all"
          >
            📄 View Internship Certificate
          </a>
        </div>
      </motion.div>
    </section>
  );
}
