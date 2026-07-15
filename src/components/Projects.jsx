const Projects = () => {
  const projects = [
    {
      title: "MoodMunch",
      image: "/moodmunch.png",
      description:
        "Developed an ingredient-based recipe recommendation engine using Python with Gemini API integration for AI-generated recipe suggestions, nutrition tracking, allergen alerts, and health-goal filtering.",
      tech: ["React", "Fast API", "Python"],
    },
    {
      title: "Hostel Hive",
      image: "/hostelhive.png",
      description:
        "Full-stack Django hostel management platform with role-based access control, secure authentication, complaint management, and MySQL database integration.",
      tech: ["Django", "MySQL", "Python"],
    },
    {
      title: "Study Planner",
      image: "/studyplanner.png",
      description:
        "AI-powered study assistant using Gemini AI to generate summaries, explanations, and answers for study topics.",
      tech: ["React", "Gemini AI", "Python"],
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-5xl font-bold text-center mb-4">
        Projects
      </h2>

      <p className="text-center text-gray-400 mb-16">
        Some of the projects I've built using modern web technologies and AI.
      </p>

      <div className="grid md:grid-cols-3 gap-8">

        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-8">

              <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Projects;