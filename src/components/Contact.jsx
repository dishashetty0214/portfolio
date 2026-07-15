import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-5xl mx-auto text-center"
    >
      <h2 className="text-5xl font-bold mb-12">
        Contact Me
      </h2>

      <p className="text-xl text-gray-300 mb-12">
        Open to internships, full-time opportunities and exciting projects.
      </p>

      <div className="flex justify-center flex-wrap gap-8">

        <a
          href="mailto:dishamshetty2004@gmail.com"
          className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-3"
        >
          <FaEnvelope />
          Email
        </a>

        <a
          href="https://github.com/dishashetty0214"
          target="_blank"
          rel="noreferrer"
          className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-3"
        >
          <FaGithub />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/disha-shetty-1029382a0/"
          target="_blank"
          rel="noreferrer"
          className="bg-white/5 border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-3"
        >
          <FaLinkedin />
          LinkedIn
        </a>

      </div>
    </section>
  );
};

export default Contact;