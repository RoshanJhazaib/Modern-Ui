 import testimonial_1 from '../assets/testimonials1.jpg'
 import testimonial_2 from '../assets/testimonials2.jpg'
 import testimonial_3 from '../assets/testimonials3.jpg'
 
 export const codeExamples = {
  "App.jsx": `
import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Home from "./Home";

const App = () => {

  const [theme, setTheme] = useState("dark");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === "dark" ? "light" : "dark");
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        <h1 className="text-2xl animate-pulse">Loading App...</h1>
      </div>
    );
  }

  return (
    <div className={theme === "dark" ? "bg-slate-900 text-white" : "bg-gray-100 text-black"}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Home theme={theme} />
    </div>
  );
};

export default App;
`,

  "Navbar.jsx": `
import React from "react";

const Navbar = ({ theme, toggleTheme }) => {

  return (
    <nav className="flex justify-between items-center p-5 shadow-lg">
      <h1 className="text-2xl font-bold tracking-wide">
        DevPortfolio
      </h1>

      <div className="flex gap-6 items-center">
        <a href="#" className="hover:text-blue-400 transition">Home</a>
        <a href="#" className="hover:text-blue-400 transition">Projects</a>
        <a href="#" className="hover:text-blue-400 transition">Contact</a>

        <button
          onClick={toggleTheme}
          className="px-4 py-1 rounded bg-blue-600 hover:bg-blue-700 transition"
        >
          Toggle {theme === "dark" ? "Light" : "Dark"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
`,

  "Home.jsx": `
import React, { useState, useEffect } from "react";

const Home = ({ theme }) => {

  const [counter, setCounter] = useState(0);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setUsers([
        { id: 1, name: "Ali" },
        { id: 2, name: "Sara" },
        { id: 3, name: "Ahmed" }
      ]);
    }, 1000);
  }, []);

  return (
    <section className="p-10 min-h-screen">
      <h2 className="text-4xl font-bold mb-6">Welcome Developer 🚀</h2>

      <div className="mb-8">
        <h3 className="text-xl mb-3">Counter Example (useState)</h3>
        <p className="text-lg mb-2">Current Count: {counter}</p>
        <button
          onClick={() => setCounter(counter + 1)}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded"
        >
          Increase
        </button>
      </div>
    </section>
  );
};

export default Home;
`,
};

export const floatingCard = {
  "App.jsx": {
    bgColor: "bg-blue-600",
    contactColor: "text-blue-400",
    iconColor: "text-blue-500",
    textColor: "text-white",
    contact: "app@dev.com",
    icon: "⚛️",
    title: "Application Core",
  },

  "Navbar.jsx": {
    bgColor: "bg-purple-600",
    contactColor: "text-purple-400",
    iconColor: "text-purple-500",
    textColor: "text-white",
    contact: "navbar@dev.com",
    icon: "🧭",
    title: "Navigation System",
  },

  "Home.jsx": {
    bgColor: "bg-green-600",
    contactColor: "text-green-400",
    iconColor: "text-green-500",
    textColor: "text-white",
    contact: "home@dev.com",
    icon: "🏠",
    title: "Home Component",
  },
};

export const features = [
  {
    id: 1,
    title: "Modern Web Development",
     description:
      "We build fast, scalable, and responsive websites using the latest technologies like React, Next.js, and Tailwind CSS.",
  imagePosition: "left",
    code: `
import React from "react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <h1 className="text-4xl font-bold">
        Welcome to TechWave Developers
      </h1>
    </section>
  );
}
`
  },
  {
    id: 2,
    title: "Custom Software Solutions",
     description:
      "From business dashboards to enterprise systems, we create tailored software solutions that streamline your operations.",
   imagePosition: "right",
    code: `
const express = require("express");
const app = express();

app.get("/api/dashboard", (req, res) => {
  res.json({ users: 120, revenue: "$45,000" });
});

app.listen(5000, () => console.log("Server running..."));
`
  },
  {
    id: 3,
    title: "Performance & Optimization",
     description:
      "Our solutions are optimized for speed, SEO, and performance to ensure maximum user engagement and growth.",
   imagePosition: "left",
    code: `
export async function getStaticProps() {
  const data = await fetch("https://api.example.com/data");
  const result = await data.json();

  return {
    props: { result },
    revalidate: 60
  };
}
`
  }
];


export const plans = [
  {
    id: 1,
    name: "Basic",
    price: "$19",
    description: "Perfect for individuals starting out or small projects.",
    features: [
      "5 Projects",
      "10 GB Storage",
      "Basic Support",
      "Community Access",
    ],
    buttonText: "Get Started",
    popular: false
  },
  {
    id: 2,
    name: "Pro",
    price: "$49",
    description: "Ideal for growing teams and professional developers.",
    features: [
      "Unlimited Projects",
      "100 GB Storage",
      "Priority Support",
      "Team Collaboration",
      "Advanced Analytics",
    ],
    buttonText: "Start Pro",
    popular: true 
  },
  {
    id: 3,
    name: "Enterprise",
    price: "$179.99",
    description: "For large organizations with enterprise-level needs.",
    features: [
      "Custom Projects",
      "Unlimited Storage",
      "Dedicated Support",
      "Custom Integrations",
      "Enterprise Analytics",
    ],
    buttonText: "Contact Sales",
    popular: false
  },
];
export const testimonials = [
  {
    id: 1,
    name: "Ahmed Raza",
    role: "Startup Founder",
    image: testimonial_1,
    contact: "ahmed@startup.com",
    review:
      "TechWave Developers delivered beyond expectations. The performance and UI quality were outstanding."
  },
  {
    id: 2,
    name: "Sara Khan",
    role: "Product Manager",
    image: testimonial_2,
    contact: "sara.khan@gmail.com",
    review:
      "Their team is highly professional and responsive. Our dashboard system runs flawlessly."
  },
  {
    id: 3,
    name: "Usman Ali",
    role: "CTO, Digital Agency",
    image: testimonial_3,
    contact: "+92 300 1234567",
    review:
      "From design to deployment, everything was handled smoothly. Highly recommended!"
  }
];

