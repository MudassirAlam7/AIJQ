import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  
  Youtube,
} from "lucide-react"; // Social media icons

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      // Here you can also send the email to your backend API
    }
  };

  return (
    <footer className="bg-blue-950 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {/* Contact Info */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-bold">Contact Us</h3>
          <p>📞 +91 9141716872</p>
          <p>📞 +91 9611600505</p>
          <p>📱 7019997953 (WhatsApp)</p>
          <p>✉️ karnataka.aijq@gmail.com</p>
          <p>
            🏢 Head Office: #6444, Qyamuddin Qureshi Marg, Quresh Nagar, Sadar
            Bazar, Delhi-110006
          </p>
        </motion.div>

        {/* Social Media */}
        <motion.div
          className="space-y-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-xl font-bold">Follow Us</h3>
          <div className="flex justify-center gap-4 mt-2">
            <a href="#" target="_blank">
              <Facebook className="w-6 h-6 hover:text-gray-300 transition-colors" />
            </a>
            <a href="#" target="_blank">
              <Instagram className="w-6 h-6 hover:text-gray-300 transition-colors" />
            </a>
            <a href="#" target="_blank">
              <Twitter className="w-6 h-6 hover:text-gray-300 transition-colors" />
            </a>
            <a href="#" target="_blank">
              <Linkedin className="w-6 h-6 hover:text-gray-300 transition-colors" />
            </a>
          
            <a href="#" target="_blank">
              <Youtube className="w-6 h-6 hover:text-gray-300 transition-colors" />
            </a>
          </div>
        </motion.div>

        {/* Newsletter Subscription */}
        
<motion.div
  className="space-y-4"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, delay: 0.4 }}
>
  <h3 className="text-xl font-bold text-center md:text-left text-white">
    Subscribe to our Newsletter
  </h3>
  <form
    onSubmit={handleSubscribe}
    className="flex flex-col sm:flex-row gap-2 justify-center md:justify-start items-center"
  >
    <input
      type="email"
      placeholder="Enter your email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
      className="px-4 py-2 rounded-full w-full sm:w-64 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-100 placeholder-gray-500 shadow-sm"
    />
    <motion.button
      type="submit"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-red-700 hover:bg-red-600 px-6 py-2 rounded-full font-semibold text-white shadow-md transition-colors"
    >
      Subscribe
    </motion.button>
  </form>
  {submitted && (
    <p className="text-green-400 mt-2 text-center md:text-left">
      Thank you for subscribing!
    </p>
  )}
</motion.div>


      </div>

      {/* Footer Bottom */}
      <div className="mt-12 text-center text-gray-300 text-sm">
        © 2025 All India Jamiatul Quresh | Powered by All India Jamiatul Quresh
      </div>
    </footer>
  );
};

export default Footer;
