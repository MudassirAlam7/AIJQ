import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";


import Footer from "./components/Footer";
import About from "./pages/About";
import Committee from "./pages/Commitee";
import Contact from "./pages/Contact";


const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Topbar />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element = {<Home/>}/>
            <Route path="/about" element = {<About/>}/>
            <Route path="/committee" element = {<Committee/>}/>
            <Route path="/contact" element = {<Contact/>}/>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
