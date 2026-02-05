import { motion } from "framer-motion";

export default function HighlightCards() {
  const cards = [
    {
      title: "Projects",
      desc: "ML & Web Applications",
      link: "#projects"
    },
    {
      title: "Skills",
      desc: "Python, ML, React",
      link: "#skills"
    },
    {
      title: "Experience",
      desc: "AI & ML Internship",
      link: "#experience"
    }
  ];

  return (
    <section className="px-10 py-16">
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {cards.map((card, index) => (
          <motion.a
            key={index}
            href={card.link}
            whileHover={{ y: -8, scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="cursor-pointer bg-white/10 dark:bg-white/5
                       backdrop-blur-md rounded-2xl p-8 text-center
                       border border-white/20
                       hover:shadow-xl transition-all"
          >
            <h3 className="text-xl font-bold mb-2">
              {card.title}
            </h3>
            <p className="text-gray-300">
              {card.desc}
            </p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

