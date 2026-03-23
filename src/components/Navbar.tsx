import { motion } from "framer-motion"
import { Link, NavLink } from "react-router-dom"

export const Navbar = () => {

    // const navbarVariants = {
    //     hidden: { opacity: 0},
    //     visible: { opacity: 0,
    //         transition: {
    //             duration: 0.8
    //         }
    //     }

    // }

  return (
    <motion.nav
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{duration: 0.6 }}
        className="bg-amber-950  text-white p-4 flex justify-between items-center shadow">
        
        <Link to="/" className="text-xl font-bold">
            🌍 CountryInfo
        </Link>

        <div className="flex gap-4">
            <NavLink to="/"
            className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"}>
                Home
            </NavLink>

            <NavLink to="/countries"
            className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"}>
                Countries
            </NavLink>

            <NavLink to="/about"
            className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"}>
                About
            </NavLink>
        </div>

    </motion.nav>
  )
}
