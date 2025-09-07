import React from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import ARModel from "./components/ARModel";
import BookingForm from "./components/BookingForm";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import './App.css';


function App() {
  return (
    <>
      <Navbar />
      <LandingPage />
      <ARModel />
      <BookingForm />
      <About />
      <Testimonials />
    </>
  );
}

export default App;
