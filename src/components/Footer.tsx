import { motion } from "framer-motion"
import { NavLink } from "react-router-dom"

export const Footer = () => {
  return (
    <motion.footer
    initial={{ opacity: 0, y: 80 }}
    animate= {{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="bg-amber-950 text-white p-4 text-center mt-6"
    >
        <div className="flex flex-col sm:flex-row justify-between items-center max-w-4xl mx-auto gap-4">
            <p className="text-sm">
                © {new Date().getFullYear()} CountryInfo. All rights reserved.
            </p>

        <div className="flex gap-4">
            <NavLink to="/" className="hover:underline text-sm">
            Home
            </NavLink>
            
            <NavLink to="/about" className="hover:underline text-sm">
            About
            </NavLink>

            <a
            href="https://github.com/your-github-repo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-sm"
            >
            GitHub
          </a>
        </div>
        </div>

    </motion.footer>
  )
}
