const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-5xl font-bold text-center mb-16">
        About Me
      </h2>

      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-10">

        <h3 className="text-3xl font-semibold mb-6 text-cyan-400">
          Full Stack Developer & AI Enthusiast
        </h3>

        <p className="text-gray-300 text-lg leading-8">
          I'm Disha Mahesh Shetty, a Computer Science Engineering student
          with a CGPA of 8.7 and a passion for building modern web
          applications and AI-powered solutions.
        </p>

        <p className="text-gray-300 text-lg leading-8 mt-6">
          My experience includes developing full-stack applications using
          React, Django, Python, MySQL, and integrating Generative AI
          technologies such as Gemini API.
        </p>

      </div>
    </section>
  );
};

export default About;