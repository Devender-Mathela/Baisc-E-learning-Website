import React from "react";
import { Routes, Route } from "react-router-dom";

// Shared layout
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

// Sections as pages
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Banner2 from "./components/Banner/Banner2";

const App = () => {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden bg-white text-dark">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Services />
                <Banner />
                <Subscribe />
                <Banner2 />
              </>
            }
          />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<Banner />} />
          <Route path="/team" element={<Banner2 />} />
          <Route path="/contact" element={<Subscribe />} />
          <Route path="/signin" element={<h1 className="text-center py-20 text-3xl font-bold">Sign In Page</h1>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default App;