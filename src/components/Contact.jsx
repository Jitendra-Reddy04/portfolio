export default function Contact() {
  return (
    <section id="contact" className="px-10 py-24 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>

      <p className="mb-2">
        📧{" "}
        <a
          href="mailto:jithendrar737@gmail.com"
          className="text-blue-300 hover:underline"
        >
          jithendrar737@gmail.com
        </a>
      </p>

      <p className="mb-2">
        🔗{" "}
        <a
          href="https://www.linkedin.com/in/palagiri-jitendra-reddy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-300 hover:underline"
        >
          LinkedIn Profile
        </a>
      </p>

      <p className="mb-2">
        🐙{" "}
        <a
          href="https://github.com/Jitendra-Reddy04"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-300 hover:underline"
        >
          GitHub Profile
        </a>
      </p>

      <p className="mt-4">
        📍 Kadapa, Andhra Pradesh, India
      </p>
    </section>
  );
}
