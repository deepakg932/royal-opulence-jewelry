import React, { useState } from "react";
import toast from "react-hot-toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success("Subscribed! Check your inbox.", { icon: "📧" });
      setEmail("");
    }
  };

  return (
    <section className="bg-cardBg py-16 border-y border-secondary/30">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-heading gold-text">
          Subscribe to Royal Dispatch
        </h2>
        <p className="text-textLight/70 mt-2">
          Get exclusive offers and first access to new collections.
        </p>
        <form
          onSubmit={handleSubmit}
          className="max-w-md mx-auto mt-6 flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-4 py-2 bg-background border border-secondary/50 rounded-full focus:outline-none focus:border-secondary text-textLight"
          />
          <button type="submit" className="gold-button">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
