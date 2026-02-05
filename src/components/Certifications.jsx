import { motion } from "framer-motion";

export default function Certifications() {
  return (
    <section id="certifications" className="px-10 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-3xl font-bold mb-8">
          Certifications
        </h2>

        <ul className="space-y-6 text-lg">
          {/* Certificate 1 */}
          <li className="flex items-start gap-3">
            <span className="text-purple-400 text-xl">✔</span>
            <div>
              <p className="font-medium">
                Python Programming – Skill India (NSDC)
              </p>
              <a
                href="/python_programming_skill_india.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline text-sm"
              >
                View Certificate (PDF)
              </a>
            </div>
          </li>

          {/* Certificate 2 */}
          <li className="flex items-start gap-3">
            <span className="text-purple-400 text-xl">✔</span>
            <div>
              <p className="font-medium">
                Data Analytics Job Simulation – Deloitte
              </p>
              <a
                href="/data_analytics_deloitte.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline text-sm"
              >
                View Certificate (PDF)
              </a>
            </div>
          </li>
        </ul>
      </motion.div>
    </section>
  );
}
