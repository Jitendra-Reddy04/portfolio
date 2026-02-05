export default function Skills() {
  const skills = ["HTML","CSS","Python","SQL","NumPy","Pandas","AI","ML","Git","Github"];

  return (
    <section className="px-10 py-16">
      <h2 className="text-3xl font-bold mb-8 text-center">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
        {skills.map(s => (
          <div key={s} className="bg-white/10 p-4 rounded-xl text-center hover:scale-105 transition">
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}
