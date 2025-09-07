import React from "react";

function Navbar() {
  return (
    <nav style={{ 
      padding: "15px", 
      background: "#222", 
      color: "#fff", 
      display: "flex", 
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h2>HackOdisha</h2>
      <div>
        <a href="#home" style={{ color: "#fff", margin: "0 10px" }}>Home</a>
        <a href="#about" style={{ color: "#fff", margin: "0 10px" }}>About</a>
        <a href="#booking" style={{ color: "#fff", margin: "0 10px" }}>Booking</a>
        <a href="#testimonials" style={{ color: "#fff", margin: "0 10px" }}>Testimonials</a>
      </div>
    </nav>
  );
}

export default Navbar;
