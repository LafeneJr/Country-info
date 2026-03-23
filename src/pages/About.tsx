import { motion } from "framer-motion"

export const About = () => {
  return (
    <motion.div 
      initial={{ opacity: 0}}
      animate={{ opacity: 1, y: 80 }}
      transition={{ duration: 0.6 }}
    
    className="max-w-2xl mx-auto bg-gray-200 p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">About 🌍 CountryInfo</h1>
      <p className="mb-3 text-gray-700 leading-relaxed">
        CountryInfo is a simple web app that provides information about
        countries around the world. You can browse countries by region, search
        by name, and view detailed information including population, capital,
        languages, and flags.
      </p>
      <p className="mb-3 text-gray-700 leading-relaxed">
        The data comes from the{" "}
        <a
          href="https://restcountries.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          REST Countries API
        </a>
        , which is a free and open-source service.
      </p>
      <p className="text-gray-700 leading-relaxed">
        This project was built using <strong>React</strong>,{" "}
        <strong>TypeScript</strong>, <strong>TailwindCSS</strong>, and{" "}
        <strong>React Router v7</strong>.
      </p>
    </motion.div>
  );
};
