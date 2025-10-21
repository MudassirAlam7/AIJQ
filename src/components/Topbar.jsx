import React from 'react'
import { motion } from 'framer-motion'
import { PhoneCall, Facebook, Instagram, Twitter, Linkedin, Youtube, MessageCircle } from 'lucide-react'

const Topbar = () => {
  return (
    <div className="bg-blue-950 text-white text-sm py-2 px-4 md:px-6 top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 md:gap-0">
        {/* Left side: Call */}
        <a href="tel:+919818407348">
          <div className="flex items-center space-x-1 cursor-pointer hover:text-gray-300">
            <PhoneCall size={16} />
            <span>Call</span>
          </div>
        </a>

        {/* Center: Animated Gradient Text */}
        <motion.h1
          className="text-center font-semibold text-transparent bg-clip-text 
                     bg-gradient-to-r from-red-400 via-orange-300 to-pink-400 tracking-wide text-sm md:text-base break-words"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 2.2,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          @All India Jamatul Quresh (A Social Organisation of Quresh Community of India)
        </motion.h1>

        {/* Right side: Social Icons */}
        <div className="flex items-center space-x-3">
          <a
            href="https://www.facebook.com/mujeeb.urrehman.92103?rdid=4QpOKLX11VyyLCcF#"
            target="_blank"
          >
            <Facebook size={16} className="cursor-pointer hover:text-gray-300" />
          </a>
          <a href="https://www.instagram.com/the_physio_fitness_/" target="_blank">
            <Instagram size={16} className="cursor-pointer hover:text-gray-300" />
          </a>
          <Twitter size={16} className="cursor-pointer hover:text-gray-300" />
          <a
            href="https://www.linkedin.com/in/dr-mujeeb-urrehman-pt-71835691/"
            target="_blank"
          >
            <Linkedin size={16} className="cursor-pointer hover:text-gray-300" />
          </a>
          <Youtube className="cursor-pointer hover:text-gray-300" />
          <MessageCircle className="cursor-pointer hover:text-gray-300" />
        </div>
      </div>
    </div>
  )
}

export default Topbar
