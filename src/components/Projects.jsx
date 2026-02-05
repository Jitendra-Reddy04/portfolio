import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section id="projects" className="px-10 py-24">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div whileHover={{ scale: 1.05 }} className="bg-white/10 p-6 rounded-2xl">
          <h3 className="text-xl font-semibold">Traffic Telligence</h3>
          <p className="mt-2 mb-4">
            ML model for traffic volume estimation using Random Forest.
          </p>
          <a href="https://github.com/Jitendra-Reddy04/Traffic_Telligence" className="text-blue-300">
            View on GitHub →
          </a>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-white/10 p-6 rounded-2xl">
          <h3 className="text-xl font-semibold">Library Management System</h3>
          <p className="mt-2 mb-4">
            CRUD web application with MySQL integration.
          </p>
          <a href="https://github.com/Jitendra-Reddy04/library-management-system" className="text-blue-300">
            View on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
