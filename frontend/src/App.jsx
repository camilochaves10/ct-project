import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Standard Cleaning");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8000/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          service,
          address,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit request");
      }

      alert("Request submitted successfully!");

      setName("");
      setEmail("");
      setPhone("");
      setService("Standard Cleaning");
      setAddress("");
      setMessage("");
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <main>
      <nav className="navbar">
        <div className="logo-container">
          <img src="/logo.svg" alt="Clean Tangerine Logo" className="logo" />
        </div>

        <div>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#book">Book Now</a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow">Residential & Commercial Cleaning</p>
          <h1>A fresh, bright clean for your home or office.</h1>
          <p>
            Clean Tangerine provides reliable, detailed, and friendly cleaning
            services designed to make your space shine.
          </p>
          <a className="button" href="#book">Request a Cleaning</a>
        </div>
      </section>

      <section className="trust">
        <div>Licensed</div>
        <div>Insured</div>
        <div>Background Checked</div>
        <div>Pet Friendly</div>
      </section>

      <section id="services" className="section">
        <h2>Our Services</h2>
        <div className="cards">
          <div className="card">
            <h3>Standard Cleaning</h3>
            <p>
              Recurring cleanings for kitchens, bathrooms, floors, bedrooms, and
              living spaces.
            </p>
          </div>
          <div className="card">
            <h3>Deep Cleaning</h3>
            <p>
              A more detailed clean for neglected areas, baseboards, surfaces,
              and buildup.
            </p>
          </div>
          <div className="card">
            <h3>Move In / Move Out</h3>
            <p>
              Perfect for rentals, new homes, apartments, and property
              turnovers.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="section split">
        <div>
          <h2>Our Story</h2>
          <p>
            Clean Tangerine was created to bring a fresh, modern, and trustworthy
            cleaning experience to busy homeowners and businesses.
          </p>
        </div>
        <div>
          <h2>Our Commitment</h2>
          <p>
            We focus on quality, reliability, clear communication, and customer
            satisfaction on every visit.
          </p>
        </div>
      </section>

      <section className="section reviews">
        <h2>Reviews That Speak for Themselves</h2>
        <p>“Professional, friendly, and the house looked amazing.”</p>
        <p>“Easy booking, great communication, and excellent attention to detail.”</p>
      </section>

      <section id="book" className="section booking">
        <h2>Book a Cleaning</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <input
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <select value={service} onChange={(e) => setService(e.target.value)}>
            <option>Standard Cleaning</option>
            <option>Deep Cleaning</option>
            <option>Move In / Move Out</option>
            <option>Office Cleaning</option>
          </select>

          <textarea
            placeholder="Tell us about your space"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button type="submit">Submit Request</button>
        </form>
      </section>

      <footer>
        <p>© 2026 Clean Tangerine. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default App;
