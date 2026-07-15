import {
  FaReact,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaRobot,
  FaBrain,
} from "react-icons/fa";

import {
  SiDjango,
  SiMysql,
  SiPostman,
  SiGoogle,
  SiPandas,
  SiNumpy,
  SiTailwindcss,
  SiFirebase,
} from "react-icons/si";

const Skills = () => {
  const skills = [
    {
      name: "React",
      icon: <FaReact size={40} className="text-cyan-400" />,
    },
    {
      name: "JavaScript",
      icon: <FaJs size={40} className="text-yellow-400" />,
    },
    {
      name: "Python",
      icon: <FaPython size={40} className="text-blue-400" />,
    },
    {
      name: "Django",
      icon: <SiDjango size={40} className="text-green-400" />,
    },
    {
      name: "MySQL",
      icon: <SiMysql size={40} className="text-blue-500" />,
    },
    {
      name: "Git",
      icon: <FaGitAlt size={40} className="text-orange-500" />,
    },
    {
      name: "GitHub",
      icon: <FaGithub size={40} className="text-white" />,
    },
    {
      name: "HTML",
      icon: <FaHtml5 size={40} className="text-orange-600" />,
    },
    {
      name: "CSS",
      icon: <FaCss3Alt size={40} className="text-blue-500" />,
    },
    {
      name: "REST APIs",
      icon: <SiPostman size={40} className="text-orange-400" />,
    },
    {
      name: "Gemini API",
      icon: <SiGoogle size={40} className="text-blue-400" />,
    },
    {
      name: "Generative AI",
      icon: <FaRobot size={40} className="text-purple-400" />,
    },
    {
      name: "Prompt Engineering",
      icon: <FaBrain size={40} className="text-pink-400" />,
    },
    {
      name: "Pandas",
      icon: <SiPandas size={40} className="text-blue-400" />,
    },
    {
      name: "NumPy",
      icon: <SiNumpy size={40} className="text-cyan-400" />,
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-5xl font-bold text-center mb-4">
        Skills & Technologies
      </h2>

      <p className="text-center text-gray-400 mb-16">
        Technologies and tools I use to build scalable web and AI-powered applications.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
          >
            {skill.icon}

            <p className="font-medium text-center">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;