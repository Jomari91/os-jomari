"use client";
import Link from "next/link";
import Image from "next/image";
import React from 'react';

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  link: string;
  image: string;
  openInNewTab: boolean;
}

interface SkillItem {
    id: number;
    title: string;
    description: string;
    icon: React.ReactNode; 
}

// --- CONFIGURATION (ROBLOX THEME: COMPACT EDITION) ---
const BACKGROUND_COLOR = "bg-[#1C212E]";
const CARD_BG_COLOR = "bg-[#2A3140]";
const ACCENT_COLOR_CLASS = "text-[#00BFFF]";
const GOLD_COLOR_CLASS = "text-[#FFD700]";
const BUTTON_BG_COLOR = "bg-[#FFD700]";
const BUTTON_HOVER_CLASS = "hover:bg-[#FFC700] hover:shadow-[6px_6px_0_0_#00BFFF] transition-all duration-150 ease-in-out";
const BORDER_COLOR = "border-[#00BFFF]";
const NAME = "JOMARI ANDALES";

export default function Home(): React.JSX.Element {
  
  const portfolioItems: PortfolioItem[] = [
    {
      id: 2,
      title: "FCFS Scheduler Simulator",
      description:
        "A simulator for the First-Come, First-Served (FCFS) CPU scheduling algorithm, visualizing process execution.",
      link: "/projects/fcfs",
      image: "/7-evelyn.png", 
      openInNewTab: true,
    },
    {
      id: 3,
      title: "Botchokoy E-Commerce Shop",
      description:
        "A simple e-commerce site mock-up featuring product browsing, search, cart, and secure checkout process.",
      link: "https://botchokoy.vercel.app/",
      image: "/7-evelyn.png", 
      openInNewTab: true,
    },
  ];

  const skillItems: SkillItem[] = [
    { id: 1, title: "Front-end Dev", description: "...", icon: '💻' },
    { id: 2, title: "UI/UX Design", description: "...", icon: '🎨' },
    { id: 3, title: "Back-end Logic", description: "...", icon: '⚙️' },
    { id: 4, title: "Database Mgmt", description: "...", icon: '🗄️' },
    { id: 5, title: "Next.js", description: "...", icon: '⚡' },
    { id: 6, title: "React", description: "...", icon: '⚛️' },
  ];

  const heroImage = "/jomari.jpg"; 

  return (
    <main className={`min-h-screen text-white font-sans ${BACKGROUND_COLOR}`}>
      
      {/* Top Navigation */}
      <nav className={`${CARD_BG_COLOR} shadow-xl sticky top-0 z-10 border-b-2 ${BORDER_COLOR}`}>
        <div className="flex items-center justify-between py-3 px-8 max-w-7xl mx-auto">
          <div className="flex items-center">
            <span className={`font-extrabold text-2xl tracking-widest ${GOLD_COLOR_CLASS} border-3 ${BORDER_COLOR} p-1 shadow-md`}>
           
            </span>
          </div>
          <div className="flex space-x-6 items-center">
            <Link href="#" className={`text-sm font-extrabold ${GOLD_COLOR_CLASS} hover:text-white transition-colors`}>Home</Link>
            <Link href="#about" className={`text-sm font-extrabold ${GOLD_COLOR_CLASS} hover:text-white transition-colors`}>About</Link>
            <Link href="#portfolio" className={`text-sm font-extrabold ${GOLD_COLOR_CLASS} hover:text-white transition-colors`}>Portfolio</Link>
            <Link href="#contact" className={`text-sm font-extrabold ${GOLD_COLOR_CLASS} hover:text-white transition-colors`}>
              <span className={`px-3 py-1 ${BUTTON_BG_COLOR} text-[#1C212E] border-3 ${BORDER_COLOR} ${BUTTON_HOVER_CLASS} shadow-[3px_3px_0_0_#00BFFF]`}>
                Contact
              </span>
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-4 md:p-8 relative">

        {/* Hero Section */}
        <section className="pt-16 pb-12 flex flex-col md:flex-row items-start justify-between relative border-6 border-[#FFD700] p-6 shadow-xl">
          
          <div className="md:w-3/5 mb-8 md:mb-0">
            
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-3 drop-shadow-md">
              I'M <span className={`${ACCENT_COLOR_CLASS}`}>JOMARI</span>
            </h1>
      
            <p className="text-base text-white/90 mb-8 max-w-md border-l-3 pl-3 border-[#FFD700]">
                My specialty is crafting responsive, efficient, and visually stunning web Worlds using Next.js and React.
            </p>
            <div className="flex space-x-4">
              <Link href="#contact" className={`font-extrabold px-6 py-3 text-base ${BUTTON_BG_COLOR} text-[#1C212E] border-3 ${BORDER_COLOR} ${BUTTON_HOVER_CLASS} shadow-[4px_4px_0_0_#00BFFF] animate-pulse`}>
                (CONTACT)
              </Link>
            </div>
          </div>

          <div className="md:w-2/5 flex justify-end relative h-80 w-full mt-4 md:mt-0">
            <div className={`w-64 h-80 border-6 ${BORDER_COLOR} shadow-xl drop-shadow-[8px_8px_0_rgba(255,215,0,0.8)]`}>
                <Image
                    src={heroImage}
                    alt="Jomari Andales Avatar"
                    fill
                    objectFit="cover" 
                    className="opacity-95"
                    priority
                />
            </div>
          </div>
        </section>

        <hr className={`${BORDER_COLOR} my-16 border-4`} />

        {/* About Section */}
        <section id="about" className={`my-16 p-8 border-6 border-[#FFD700] ${CARD_BG_COLOR} shadow-xl`}> 
            <div className="w-full">
                <h2 className={`text-xl tracking-widest ${GOLD_COLOR_CLASS} mb-3 font-extrabold border-b-2 ${BORDER_COLOR} inline-block pr-4`}>INFO & SKILLS</h2>
                <h3 className="text-4xl font-extrabold mb-6">
                    LEVEL UP YOUR <span className={ACCENT_COLOR_CLASS}>DIGITAL PRESENCE</span>
                </h3>
                <p className="text-base text-white/90 leading-relaxed mb-10 max-w-4xl border-l-6 pl-4 border-[#FFD700] bg-[#3D405B]/50 p-3">
                    I’m Jomari Andales, a dedicated Web Developer specializing in creating immersive and highly functional digital experiences. I use modern frameworks like React and Next.js to build fast, scalable, and responsive user interfaces, merging UI/UX design principles with robust engineering.
                </p>

                <h4 className={`text-2xl font-extrabold mt-8 mb-4 ${ACCENT_COLOR_CLASS}`}>DEV TOOLBOX (CURRENT SKILLS):</h4>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                    {skillItems.map((skill) => (
                        <div key={skill.id} className={`p-3 ${BACKGROUND_COLOR} border-3 ${BORDER_COLOR} ${GOLD_COLOR_CLASS} font-extrabold flex flex-col items-center text-center space-y-1 text-sm shadow-[3px_3px_0_0_#FFD700] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-150`}>
                            <span className="text-3xl">{skill.icon}</span>
                            <span>{skill.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <hr className={`${BORDER_COLOR} my-16 border-4`} />

        {/* Portfolio Section */}
        <section id="portfolio" className="my-16">
          <div className="mb-10">
            <h2 className={`text-xl tracking-widest ${GOLD_COLOR_CLASS} mb-2 font-extrabold`}>COMPLETED BUILDS</h2>
            <h3 className="text-5xl font-extrabold">PROJECT HALL OF FAME</h3>
            <div className={`w-20 h-1.5 ${BORDER_COLOR} border-3 mt-3`}></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {portfolioItems.map((project) => (
              <div
                key={project.id}
                className={`${CARD_BG_COLOR} p-0 border-6 ${BORDER_COLOR} shadow-lg hover:shadow-[8px_8px_0_0_#FFD700] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-300`}
              >
                <div className="relative h-40 w-full border-b-3 border-[#FFD700] overflow-hidden">
                    <Image
                        src={project.image}
                        alt={`${project.title} Project Screenshot`}
                        fill
                        objectFit="cover" 
                        className="opacity-80 hover:scale-[1.03] transition-transform duration-500"
                    />
                </div>

                <div className="p-6">
                  <span className={`text-xs tracking-widest ${GOLD_COLOR_CLASS} mb-1 block font-extrabold`}>
                    LEVEL {project.id} COMPLETE
                  </span>
                  <h4 className="text-2xl font-extrabold mb-3">{project.title}</h4>
                  <p className="text-sm text-white/70 mb-5">
                    {project.description}
                  </p>
                  <Link
                    href={project.link}
                    className={`font-extrabold px-4 py-2 text-xs ${BUTTON_BG_COLOR} text-[#1C212E] border-3 ${BORDER_COLOR} ${BUTTON_HOVER_CLASS} inline-block shadow-[3px_3px_0_0_#00BFFF]`}
                    target={project.openInNewTab ? "_blank" : "_self"}
                    rel={project.openInNewTab ? "noopener noreferrer" : ""}
                  >
                    ENTER &gt;&gt;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className={`${BORDER_COLOR} my-16 border-4`} />

        {/* Contact Section */}
        <section
          id="contact"
          className={`my-16 p-8 border-6 border-[#FFD700] ${CARD_BG_COLOR} shadow-xl`}
        >
            <h3 className={`text-4xl font-extrabold mb-4 ${ACCENT_COLOR_CLASS}`}>
                START 
            </h3>
            <p className="text-base text-white/90 mb-8 max-w-xl">Send your mission details and let's start building the next great digital world.</p>
            
            <form className="max-w-md mx-auto space-y-4">
                <input
                    type="email"
                    placeholder="Player Email"
                    className={`w-full p-3 text-white ${BACKGROUND_COLOR} border-3 ${BORDER_COLOR} placeholder-white/50 focus:border-[#FFD700] focus:ring-0 outline-none transition-colors font-bold text-sm shadow-md`}
                />
                <textarea
                    placeholder="Quest Details/Message"
                    rows={4}
                    className={`w-full p-3 text-white ${BACKGROUND_COLOR} border-3 ${BORDER_COLOR} placeholder-white/50 focus:border-[#FFD700] focus:ring-0 outline-none transition-colors font-bold text-sm shadow-md`}
                />
                <button
                    type="submit"
                    className={`w-full font-extrabold px-6 py-3 text-lg ${BUTTON_BG_COLOR} text-[#1C212E] border-3 ${BORDER_COLOR} ${BUTTON_HOVER_CLASS} shadow-[4px_4px_0_0_#00BFFF]`}
                >
                    SUBMIT &gt;&gt;
                </button>
            </form>
        </section>
      </div>

      {/* Footer */}
      <footer className={`border-t-3 border-[#FFD700] py-4 text-center text-xs ${CARD_BG_COLOR} text-white/70 font-bold shadow-inner`}>
        <p>
          &copy; {new Date().getFullYear()} **{NAME}'s WORLD. All rights
          reserved. BUILD V1.2
        </p>
      </footer>
    </main>
  );
}
