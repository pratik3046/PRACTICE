import React from "react";

function Testimonials() {
  const data = [
    { name: "Alice", feedback: "Amazing platform with AR!" },
    { name: "Bob", feedback: "Super smooth booking system!" },
  ];

  return (
    <section id="testimonials" style={{ padding: "50px", textAlign: "center" }}>
      <h2>Testimonials</h2>
      {data.map((t, i) => (
        <div key={i} style={{ margin: "20px", padding: "15px", border: "1px solid #ccc" }}>
          <h4>{t.name}</h4>
          <p>"{t.feedback}"</p>
        </div>
      ))}
    </section>
  );
}

export default Testimonials;
