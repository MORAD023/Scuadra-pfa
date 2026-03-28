"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HandHeart, Rocket, User } from "lucide-react";
import Link from 'next/link';

export default function LandingPage() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  return (
    <motion.div
      className="relative min-h-screen w-full overflow-hidden bg-white font-sans text-slate-900"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >

      {/* ===== HERO HEADER (UNCHANGED) ===== */}
      <motion.header
        variants={itemVariants}
        className="flex w-full items-center justify-between px-10 md:px-20 py-4"
      >
        <nav className="flex items-center space-x-8 rounded-full border border-gray-100 bg-white px-10 py-3 shadow-lg shadow-gray-200/50">
          {['FEATURES', 'HOW IT WORKS', 'COMMUNITY', 'CONTACT'].map((item) => (
            <a key={item} href="#" className="text-[10px] font-bold tracking-widest text-gray-500 hover:text-blue-600 transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <div className="flex space-x-4">
          <button className="rounded-lg bg-blue-600 px-8 py-2 text-xs font-bold text-white transition hover:bg-blue-700"> <Link href="/">
            LOG IN  </Link>
          </button>
          <button href="/Signup" className="rounded-lg border-2 border-blue-600 px-8 py-2 text-xs font-bold text-blue-600 transition hover:bg-blue-50"> <Link href="/Signup">
            SIGN IN </Link>
          </button>
        </div>
      </motion.header>

      {/* ===== HERO TEXT ===== */}
      <div className="items-center text-center mt-12 flex flex-col gap-6">
        <motion.h1 variants={itemVariants} className="text-5xl font-bold tracking-tight text-black">
          Built for the New Generation <br />
          of <span className="text-[#2563eb]">Moroccan Builders</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="max-w-3xl mx-auto text-[16px] md:text-[19px] leading-relaxed text-gray-500 font-medium tracking-tight">
          A Platform Designed To Help Moroccan Entrepreneurs Turn Ideas Into<br className="hidden md:block" />
          Real Projects — Even Without A Team, Funding, Or Connections.
        </motion.p>

        <motion.div variants={itemVariants}>
          <button className="rounded-lg bg-blue-600 px-8 py-3 text-xs font-bold text-white transition hover:bg-blue-700 shadow-lg shadow-blue-200">
            START BUILDING
          </button>
        </motion.div>
      </div>

      {/* ===== HERO IMAGE ===== */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.div variants={itemVariants} className="mt-8 w-full max-w-8xl pointer-events-none select-none">
          <Image
            src="/Handshaking.jpg"
            alt="Handshake"
            width={1440}
            height={600}
            priority
            className="w-full h-auto object-contain mix-blend-multiply"
          />
        </motion.div>
      </div>

      {/* ===== ORIGINAL LANDING PAGE STARTS HERE (UNCHANGED) ===== */}

      <div className="relative min-h-screen w-full overflow-hidden bg-white font-sans text-slate-900">



        <main className="relative mt-20 mx-auto py-20 max-w-7xl px-4 sm:px-10">
          <div className="flex flex-col items-center md:flex-row">

            <div className="relative z-0 w-full md:w-[650px]">
              <div className="rounded-br-[80px] rounded-tr-[80px] bg-[#2563eb] py-16 pl-20 pr-12 text-white shadow-2xl">

                <div className="space-y-14">

                  {[1, 2, 3].map((num, i) => {
                    const data = [
                      {
                        title: "Find Local Talent",
                        desc: "Connect with Moroccan developers, designers, marketers, and business minds ready to collaborate."
                      },
                      {
                        title: "Validate Your Idea",
                        desc: "Share your concept, collect feedback, and test your idea before investing time and money."
                      },
                      {
                        title: "Build Without Capital",
                        desc: "Start with skills and partnerships instead of waiting for funding."
                      }
                    ];

                    return (
                      <div key={i} className="relative flex items-start">
                        <div className="absolute -left-28 top-[-10px] flex h-16 w-16 items-center justify-center rounded-full bg-white text-4xl font-black italic text-[#2563eb] shadow-md">
                          {num}
                        </div>
                        <div>
                          <h2 className="text-4xl font-bold tracking-tight">{data[i].title}</h2>
                          <p className="mt-3 text-sm leading-relaxed text-blue-100 max-w-sm">
                            {data[i].desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}

                </div>
              </div>
            </div>

            <div className="relative z-10 -mt-20 w-full md:-ml-24 md:mt-0 md:w-1/2">
              <div className="relative aspect-[4/5] w-full transform scale-110">
                <Image
                  src="/cheerful-business-people.jpg"
                  alt="Team"
                  fill
                  className="object-contain drop-shadow-[-20px_20px_30px_rgba(0,0,0,0.15)]"
                  priority
                />
              </div>
            </div>

          </div>
        </main>

        {/* HOW IT WORKS */}
        <div className="min-h-screen flex items-center justify-center bg-[#ffffff] px-2 -mt-30">
          <div className="max-w-6xl w-full text-center">

            <h1 className="text-6xl md:text-5xl font-extrabold mb-16">
              <span className="text-blue-600">HOW IT</span>{" "}
              <span className="text-gray-900">WORKS ?</span>
            </h1>

            <div className="flex items-center justify-between flex-col  md:flex-row gap-10 md:gap-0 ">

              {[{
                icon: <HandHeart size={42} />,
                title: "Share Your Idea",
                desc: "Describe your project and goals clearly."
              }, {
                icon: <Rocket size={42} />,
                title: "Build & Launch",
                desc: "Collaborate and bring your idea to life."
              }, {
                icon: <User size={42} />,
                title: "Connect With Builders",
                desc: "Match with ambitious Moroccans who believe in your vision."
              }].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center max-w-xs">
                  <div className="w-20 h-20 flex items-center justify-center rounded-full border-2 border-blue-500 text-blue-500 mb-4">
                    {step.icon}
                  </div>
                  <h3 className="text-lg md:text-3xl font-semibold text-blue-600">{step.title}</h3>
                  <p className="text-sm  text-gray-500 mt-5">{step.desc}</p>
                </div>
              ))}

            </div>
          </div>
        </div>

      </div>


      <section className="w-full h-screen bg-[#ffffff] flex items-center justify-center relative overflow-hidden -mt-30">

        {/* LEFT BLUE GLOW */}
        <div className="absolute bottom-[-120px] left-[-120px] w-[300px] h-[300px] bg-blue-500 opacity-30 blur-[120px]" />

        <div className="w-full max-w-7xl flex items-center justify-between px-10">

          {/* TEXT */}
          <div className="max-w-xl">
            <h1 className="text-[56px] font-extrabold leading-[1.05] text-black">
              BUILT BY <br />
              <span className="text-blue-600">MOROCCANS</span> <br />
              FOR <span className="text-blue-600">MOROCCANS</span>
            </h1>

            <p className="text-400 text-[14px] mt-6 leading-relaxed max-w-md">
              “I HAD AN IDEA BUT NO TEAM. WITHIN WEEKS, I CONNECTED WITH A
              DEVELOPER AND A DESIGNER. TODAY, WE’RE LAUNCHING OUR MVP.”
            </p>

            <p className="text-gray-400 text-[12px] mt-3">
              YASSINE – STARTUP FOUNDER, CASABLANCA
            </p>
          </div>

          {/* IMAGE SIDE */}
          <div className="relative w-[503px] h-[605px]">

            {/* GLOW BEHIND */}
            <div className="absolute inset-0 scale-85 bg-blue-500 opacity-20 blur-3xl rounded-full" />

            {/* BLUE SHAPE */}
            <div className="absolute inset-0 bg-blue-600 rounded-[60px]" />

            <Image
              width={853}
              height={725}
              src="/man.jpg"
              alt="hero"
              className="absolute inset-0 w-full h-full object-cover rounded-[60px]"
            />
          </div>
        </div>
      </section>
    </motion.div>
  );
}