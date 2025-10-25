import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Heart, GraduationCap, Calendar, Ambulance, Star } from "lucide-react";

// Banner images
import banner1 from "../assets/1st.jpg";
import banner2 from "../assets/2nd.jpg";
import banner3 from "../assets/3rd.jpg";
import banner4 from "../assets/4th.jpg";
import banner5 from "../assets/5th.jpg";
import banner6 from "../assets/6th.jpg";
import banner7 from "../assets/7th.jpg";
import banner8 from "../assets/8th.jpg";
import banner9 from "../assets/9th.jpg";
import banner10 from "../assets/10th.jpg";
import eventBanner from "../assets/upcoming event.jpg"; // ← your uploaded image

const images = [banner1, banner2, banner3, banner4, banner5, banner6, banner7, banner8, banner9, banner10];

// Dummy news data
const newsItems = [
  {
    title: "Annual Community Gathering 2025",
    description:
      "Join us for the annual gathering of Quresh community members across India.",
    date: "Oct 15, 2025",
    image: banner2,
  },
  {
    title: "Charity Event for Education",
    description:
      "Our latest initiative to provide educational support to underprivileged children.",
    date: "Sep 30, 2025",
    image: banner3,
  },
  {
    title: "Cultural Festival Highlights",
    description:
      "Celebrating our rich culture with music, dance, and traditional food.",
    date: "Aug 20, 2025",
    image: banner4,
  },
];

// Assistance / Services Section
const services = [
  {
    title: "Caste Certificate",
    icon: User,
    description: "Assistance to obtain caste certificates quickly and hassle-free.",
    color: "bg-blue-200",
  },
  {
    title: "Widow Pension",
    icon: Heart,
    description: "Support for widows under government pension schemes.",
    color: "bg-pink-200",
  },
  {
    title: "Scholarship",
    icon: GraduationCap,
    description: "Guidance and support for educational scholarships.",
    color: "bg-yellow-200",
  },
  {
    title: "Old Age Pension",
    icon: Calendar,
    description: "Help for elderly to apply for old age pension benefits.",
    color: "bg-green-200",
  },
  {
    title: "Health Card Scheme",
    icon: Ambulance,
    description: "Assistance to apply for health card and medical benefits.",
    color: "bg-red-200",
  },
];

const Home = () => {
  const [index, setIndex] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* Banner Slider */}
      <div className="relative w-full h-[85vh] overflow-hidden">
        <AnimatePresence>
          <motion.img
            key={images[index]}
            src={images[index]}
            alt={`banner-${index}`}
            className="absolute w-full h-full object-cover opacity-70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </AnimatePresence>

        {/* Overlay Message */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/30 px-4">
          <motion.h1
            className="text-4xl md:text-6xl font-bold drop-shadow-lg"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1 }}
          >
            A Social Organisation of Quresh Community of India
          </motion.h1>
          <motion.p
            className="mt-4 text-lg md:text-xl font-medium max-w-2xl drop-shadow-md"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Founded By Baba-E-Qureshi-Bhayya Rashiddin in 1924
          </motion.p>
        </div>
      </div>

      {/* Upcoming Grand Event Section */}
<section className="py-20 bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 text-white relative overflow-hidden">
  <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')]"></div>
  <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
    <motion.h2
      className="text-4xl md:text-5xl font-bold mb-6 text-yellow-400 drop-shadow-lg"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      🎉 Upcoming Grand Event 2025 🎉
    </motion.h2>

    <motion.p
      className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mb-10 leading-relaxed"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2 }}
      viewport={{ once: true }}
    >
      Join us for the <span className="text-yellow-300 font-semibold">Centenary Celebration</span> of{" "}
      <span className="text-yellow-300 font-semibold">All India Jamiatul Quresh (Regd.)</span> — 
      100 years of unity, service, and brotherhood. This grand event will focus on
      <span className="text-yellow-300 font-semibold"> Education, Social Awareness, and Nation Building.</span>
    </motion.p>

    <div className="grid md:grid-cols-3 gap-8 text-left text-white">
      <motion.div
        className="bg-blue-900/70 p-6 rounded-xl shadow-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <h3 className="text-xl font-semibold text-yellow-400 mb-3">📅 Date & Time</h3>
        <p className="text-gray-200">1st November 2025, 10:00 AM onwards</p>
      </motion.div>

      <motion.div
        className="bg-blue-900/70 p-6 rounded-xl shadow-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <h3 className="text-xl font-semibold text-yellow-400 mb-3">📍 Venue</h3>
        <p className="text-gray-200">
         India Islamic Cultural Centre, Lodhi Road , New Delhi - 110003
        </p>
      </motion.div>

      <motion.div
        className="bg-blue-900/70 p-6 rounded-xl shadow-lg"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        viewport={{ once: true }}
      >
        <h3 className="text-xl font-semibold text-yellow-400 mb-3">🎯 Theme</h3>
        <p className="text-gray-200">
          "Raising Awareness about Educational Barriers and the Dowry System"
        </p>
      </motion.div>
    </div>

    <motion.div
      className="mt-12 bg-yellow-400/20 border border-yellow-400 rounded-2xl p-6 max-w-3xl mx-auto shadow-lg"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      viewport={{ once: true }}
    >
      <h3 className="text-2xl font-bold text-yellow-300 mb-3 text-center">Chief Guests</h3>
      <p className="text-lg text-gray-100 text-center">
        Hon’ble Prime Minister <span className="font-semibold text-yellow-300">Shri Narendra Modi</span> <br />
        & Hon’ble Home Minister <span className="font-semibold text-yellow-300">Shri Amit Shah</span>
      </p>
    </motion.div>
  </div>
</section>


      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-10">
            Upcoming Events
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "All India Jamiatul Quresh (Regd.) Conference",
                date: "Nov 1, 2025",
                description:
                  "Celebrating 100 Years of Unity, Service & Brotherhood — Raising awareness about educational barriers and the dowry system.",
                image: eventBanner,
                highlight: true,
              },
              {
                title: "Charity Event for Education",
                date: "Nov 5, 2025",
                description:
                  "Providing educational support to underprivileged children.",
                image: banner2,
              },
              {
                title: "Cultural Festival",
                date: "Dec 20, 2025",
                description:
                  "Music, dance, and traditional food to celebrate our culture.",
                image: banner3,
              },
            ].map((event, idx) => (
              <motion.div
                key={idx}
                className={`rounded-lg shadow-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                  event.highlight
                    ? "border-4 border-yellow-500 scale-105 bg-yellow-50"
                    : "bg-white"
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Featured Tag */}
                {event.highlight && (
                  <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold shadow-md">
                    <Star className="w-4 h-4" /> Featured Event
                  </div>
                )}

                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <p className="text-sm text-gray-500 mb-2">{event.date}</p>
                  <h3
                    className={`text-lg font-semibold mb-2 ${
                      event.highlight ? "text-yellow-700" : "text-gray-800"
                    }`}
                  >
                    {event.title}
                  </h3>
                  <p className="text-gray-700">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">
            Latest News
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {newsItems.map((news, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(0,0,0,0.2)" }}
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-gray-500 mb-2">{news.date}</p>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {news.title}
                  </h3>
                  <p className="text-gray-600">{news.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Assistance / Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">
            Our Assistance Programs
          </h2>
          <div className="grid md:grid-cols-5 sm:grid-cols-2 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  className={`flex flex-col items-center text-center p-6 rounded-lg ${service.color} cursor-pointer`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0,0,0,0.2)" }}
                >
                  <Icon className="w-12 h-12 mb-4 text-blue-900" />
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-gray-700 text-sm">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistics / Achievements Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-10">Our Impact</h2>
          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
            {[
              { title: "Families Assisted", value: 1200 },
              { title: "Scholarships Granted", value: 350 },
              { title: "Events Organized", value: 75 },
              { title: "Volunteers", value: 150 },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="bg-white p-6 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
              >
                <p className="text-4xl font-bold text-blue-800">{stat.value}+</p>
                <p className="mt-2 text-gray-700">{stat.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      
    </div>
  );
};

export default Home;
