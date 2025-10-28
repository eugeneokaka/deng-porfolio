"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Download } from "lucide-react";

export default function Page() {
  return (
    <main className="bg-[#0e1525] text-white min-h-screen font-sans">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

// ─── Navbar ─────────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 text-sm bg-transparent">
      <h1 className="text-xl font-bold">DengDev</h1>
      <ul className="hidden md:flex gap-8">
        <li>
          <a href="#about" className="hover:text-cyan-400">
            About
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-cyan-400">
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-cyan-400">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}

// ─── Hero Section ──────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20 md:py-24 gap-12 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 text-center md:text-left"
      >
        <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          <span className="text-gray-300">CREATIVE</span> <br />
          <span className="text-cyan-400">FULLSTACK DEVELOPER</span>
        </h2>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto md:mx-0">
          I’m Deng, a passionate fullstack developer building modern web
          experiences that merge creativity, performance, and functionality.
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">
            Hire Me
          </Button>
          <a href="#contact">
            <Button
              variant="outline"
              className="border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white"
            >
              Contact
            </Button>
          </a>
        </div>
      </motion.div>

      <motion.img
        src="/hero.jpg"
        alt="developer illustration"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg rounded-2xl mx-auto object-contain"
      />
    </section>
  );
}

// ─── About Section ─────────────────────────────────────────────────────
function About() {
  return (
    <section
      id="about"
      className="px-6 md:px-20 py-20 md:py-24 bg-[#111a2e] flex flex-col md:flex-row items-center gap-12 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex-1 text-center md:text-left"
      >
        <h3 className="text-3xl md:text-4xl font-bold mb-4">
          About <span className="text-cyan-400">Me</span>
        </h3>
        <p className="text-gray-400 leading-relaxed">
          I’m a developer who loves to turn ideas into clean, efficient code. I
          specialize in Next.js, React, Node.js, and modern UI systems like
          shadcn/ui. I’ve built and deployed multiple fullstack projects
          focusing on scalability and design polish.
        </p>
        <p className="text-gray-400 mt-4">
          When I’m not coding, I explore design trends, contribute to
          open-source, and share tutorials that simplify complex tech for
          beginners.
        </p>
      </motion.div>

      <motion.img
        src="/five.jpg"
        alt="about illustration"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-[260px] sm:max-w-sm md:max-w-md lg:max-w-lg rounded-2xl mx-auto object-contain"
      />
    </section>
  );
}

// ─── Projects Section ──────────────────────────────────────────────────
function Projects() {
  const works = [
    {
      title: "Real Estate Listing App",
      image: "/four.jpg",
      category: "Fullstack",
      description:
        "A modern platform for property listings, built with Next.js, Prisma, and PostgreSQL. Features authentication, admin control, and instant search.",
      link: "#",
    },
    {
      title: "Spare Parts Marketplace",
      image: "/one.png",
      category: "E-commerce",
      description:
        "An e-commerce app connecting vehicle spare parts sellers and buyers. Built using Next.js, Tailwind, and Stripe integration.",
      link: "#",
    },
    {
      title: "Portfolio & Blog",
      image: "/two.jpg",
      category: "Frontend",
      description:
        "A responsive developer portfolio with integrated blog and project showcases using MDX, Next.js, and shadcn/ui.",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="px-8 md:px-20 py-24 bg-[#0e1525]">
      <h3 className="text-4xl font-bold mb-16 text-center">
        My Recent <span className="text-cyan-400">Works</span>
      </h3>

      <div className="grid md:grid-cols-3 gap-10">
        {works.map((work, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="relative group rounded-2xl overflow-hidden shadow-lg bg-gradient-to-b from-[#131b31] to-[#0e1525] hover:shadow-cyan-600/30 transition-all duration-500">
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-64 object-cover rounded-t-2xl group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center text-center p-6">
                <h4 className="text-xl font-bold text-white mb-2">
                  {work.title}
                </h4>
                <p className="text-gray-300 text-sm mb-4">{work.description}</p>
                <Button
                  asChild
                  className="bg-cyan-500 hover:bg-cyan-600 text-white"
                >
                  <a href={work.link} target="_blank" rel="noopener noreferrer">
                    View Project
                  </a>
                </Button>
              </div>

              {/* Bottom info */}
              <div className="p-5">
                <p className="text-cyan-400 text-sm uppercase tracking-wide mb-1">
                  {work.category}
                </p>
                <h4 className="text-lg font-semibold">{work.title}</h4>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Contact Section ───────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("❌ Failed to send message. Try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("⚠️ Error sending message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="px-8 md:px-20 py-24 bg-[#111a2e]">
      <h3 className="text-4xl font-bold mb-6">
        Got a project in <span className="text-cyan-400">mind?</span>
      </h3>
      <p className="text-gray-400 mb-12 max-w-lg">
        Let’s bring your ideas to life. I’m available for freelance,
        collaborations, or long-term projects.
      </p>

      <form className="max-w-2xl space-y-4" onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row gap-4">
          <Input
            placeholder="Your Name"
            value={form.name}
            className="bg-[#0e1525] border-gray-700"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            placeholder="Your Email"
            value={form.email}
            className="bg-[#0e1525] border-gray-700"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <Textarea
          placeholder="Your Message"
          value={form.message}
          className="bg-[#0e1525] border-gray-700 h-32"
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <Button
          disabled={loading}
          className="bg-cyan-500 hover:bg-cyan-600 text-white"
          type="submit"
        >
          {loading ? (
            "Sending..."
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" /> Send Message
            </>
          )}
        </Button>
        {status && <p className="text-gray-300 mt-2">{status}</p>}
      </form>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="px-8 md:px-20 py-8 border-t border-gray-800 text-gray-500 text-sm flex flex-col md:flex-row justify-between items-center">
      <p>© {new Date().getFullYear()} Deng. All rights reserved.</p>
      <div className="flex gap-6 mt-4 md:mt-0">
        <a href="#" className="hover:text-cyan-400">
          Twitter
        </a>
        <a href="#" className="hover:text-cyan-400">
          GitHub
        </a>
        <a href="#" className="hover:text-cyan-400">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
