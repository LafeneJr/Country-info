import { motion } from "framer-motion"
import user1 from "../assets/user1.jfif"
import { Link } from "react-router-dom"
import { RiArrowRightLine } from "react-icons/ri"

export const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: 1, y: 20 }}
      transition={{ duration: 0.6 }}
      className="px-2 py-10 md:px-0"
    >
      <div className="items-center max-w-6xl mx-auto md:px-10">
        <div className="flex flex-col md:flex-row items-center sm:mx-3 gap-6">
          
          {/* Text Section */}
          <div className="space-y-6 sm:max-w-md lg:max-w-lg">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              <span className="block text-gray-900 xl:inline">
                Explore Countries with{" "}
              </span>
              <span className="block text-blue-600 xl:inline">
                Real-Time Data
              </span>
            </h1>

            <p className="text-base text-gray-800 sm:max-w-md lg:text-lg">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Accusamus, tenetur ab vol, saepe odit asperiores facere
              perspiciatis aliquid, nam non nesciunt maxime.
            </p>

            <div className="flex space-x-3">
              <Link 
                to="/countries" 
                className="bg-amber-950 text-white p-3 rounded-2xl mt-4 flex items-center"
              >
                Explore Now
                <RiArrowRightLine className="ml-2" />
              </Link>

              <Link 
                to="/about" 
                className="bg-amber-950 text-white p-3 rounded-2xl mt-4 flex items-center"
              >
                Learn More
                <RiArrowRightLine className="ml-2" />
              </Link>
            </div>
          </div>

          {/* Image Section */}
          <div className="w-full md:w-1/2 md:px-3">
            <img className="rounded-xl" src={user1} alt="image" />
          </div>

        </div>
      </div>
    </motion.div>
  )
}
