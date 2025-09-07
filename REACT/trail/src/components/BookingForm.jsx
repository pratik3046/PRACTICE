import React, { useState } from "react";

function BookingForm() {
  const [form, setForm] = useState({ name: "", email: "", date: "", service: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking Successful!\nName: ${form.name}\nEmail: ${form.email}`);
    setForm({ name: "", email: "", date: "", service: "" });
  };

  return (
    <section id="booking" style={{ padding: "40px", textAlign: "center" }}>
      <h2>Book a Service</h2>
      <form onSubmit={handleSubmit} style={{ display: "inline-block", textAlign: "left" }}>
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required /><br /><br />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required /><br /><br />
        <input type="date" name="date" value={form.date} onChange={handleChange} required /><br /><br />
        <input type="text" name="service" placeholder="Service" value={form.service} onChange={handleChange} required /><br /><br />
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default BookingForm;
