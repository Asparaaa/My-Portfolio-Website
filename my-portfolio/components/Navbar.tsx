import Link from "next/link";
import GradientText from "./GradientText";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center p-6 bg-gray-950 backdrop-blur-md shadow-lg">
      <div className="text-2xl font-bold">
        <GradientText
          colors={["#ffffff", "#1F51FF", "#ffffff", "#1F51FF", "#ffffff"]}
          animationSpeed={7}
          showBorder={false}
          className="custom-class"
        >
          <Link href="/">Asparaaa</Link>
        </GradientText>
      </div>
      <ul className="flex space-x-6 font-medium">
        <li>
          <a
            href="#profile"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Profile
          </a>
        </li>
        <li>
          <a
            href="#projects"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Projects
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
