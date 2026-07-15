import { Link } from "react-scroll";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#050816]/80 backdrop-blur-lg border-b border-white/10">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-3xl font-bold text-cyan-400">
          Disha.
        </h1>

        <div className="hidden md:flex gap-8 text-lg">

          <Link to="about" smooth={true} className="cursor-pointer hover:text-cyan-400">
            About
          </Link>

          <Link to="experience" smooth={true} className="cursor-pointer hover:text-cyan-400">
            Experience
          </Link>

          <Link to="skills" smooth={true} className="cursor-pointer hover:text-cyan-400">
            Skills
          </Link>

          <Link to="projects" smooth={true} className="cursor-pointer hover:text-cyan-400">
            Projects
          </Link>

          <Link to="contact" smooth={true} className="cursor-pointer hover:text-cyan-400">
            Contact
          </Link>

        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-4 p-6 bg-[#0f172a]">

          <Link to="about" smooth={true}>About</Link>
          <Link to="experience" smooth={true}>Experience</Link>
          <Link to="skills" smooth={true}>Skills</Link>
          <Link to="projects" smooth={true}>Projects</Link>
          <Link to="contact" smooth={true}>Contact</Link>

        </div>
      )}

    </nav>
  );
};

export default Navbar;