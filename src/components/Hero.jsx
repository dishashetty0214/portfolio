import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-2 rounded-full border border-cyan-400 text-cyan-400 mb-6">
            🚀 Available for Opportunities
          </span>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi,
            <br />
            I'm <span className="text-cyan-400">Disha</span>
          </h1>

          <div className="text-2xl md:text-3xl mt-6 font-semibold text-gray-300 h-12">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                1500,
                "AI Enthusiast",
                1500,
                "Python Developer",
                1500,
                "React Developer",
                1500,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 text-lg mt-6 max-w-xl leading-relaxed">
            Building AI-powered applications, scalable full-stack solutions,
            and intuitive user experiences using React, Django, Python and MySQL.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">

            <a
              href="/Disha_Resume.pdf"
              download
              className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Download Resume
            </a>

            <a
              href="https://github.com/dishashetty0214"
              target="_blank"
              rel="noreferrer"
              className="border border-white/20 px-6 py-3 rounded-xl hover:border-cyan-400 transition"
            >
              GitHub
            </a>

          </div>

          <div className="flex gap-6 mt-8 text-3xl">

            <a
              href="https://github.com/dishashetty0214"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/disha-shetty-1029382a0/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-cyan-500/20 blur-[120px] rounded-full"></div>

            <div className="absolute inset-0 bg-purple-500/20 blur-[150px] rounded-full"></div>

            {/* Photo Card */}
            <div className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-4 shadow-2xl">

              <img
                src="/background.png"
                alt="Disha"
                className="w-[350px] md:w-[420px] rounded-2xl object-cover"
              />

            </div>

          </div>
        </motion.div>

      </div>

    </section>
  );
};

export default Hero;