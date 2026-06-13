"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Camera,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Rocket,
  Send,
  Smartphone,
  Sun,
  Users,
  X,
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { interests, projects, recentTech, skillGroups, skillIcons, timeline } from "@/lib/data";
import { riseIn, softSpring, spring, stagger } from "@/lib/motion";

const navItems = ["About", "Tech", "Skills", "Education", "Projects", "Experience", "Contact"];

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function SectionHeading({
  eyebrow,
  title,
  command,
}: {
  eyebrow: string;
  title: string;
  command: string;
}) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={riseIn}
    >
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-teal-600 dark:text-teal-300">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black text-slate-950 dark:text-white sm:text-5xl">
        {title}
      </h2>
      <p className="terminal-line mt-4 font-mono text-sm text-slate-500 dark:text-slate-400">
        galvin@portfolio:~$ {command}
      </p>
    </motion.div>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-slate-950 text-white"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: "none" }}
      transition={{ delay: 1.35, duration: 0.65 }}
    >
      <motion.div
        className="glass w-[min(86vw,30rem)] rounded-3xl p-7"
        initial={{ scale: 0.92, y: 18 }}
        animate={{ scale: 1, y: 0 }}
        transition={spring}
      >
        <div className="mb-5 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-ember" />
          <span className="h-3 w-3 rounded-full bg-signal" />
          <span className="h-3 w-3 rounded-full bg-aurora" />
        </div>
        <p className="font-mono text-sm text-teal-200">booting portfolio interface</p>
        <motion.div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-teal-300 via-rose-300 to-yellow-200"
            initial={{ width: "4%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.15, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Background() {
  const snippets = ["const cloud = secure()", "iot.listen()", "deploy --prod", "tailwind.build()", "api.status: 200"];

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="mesh absolute inset-0 opacity-60 dark:opacity-30"
        style={{ backgroundPosition: "0px 0px" }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[65vh] bg-[conic-gradient(from_120deg_at_50%_20%,rgba(45,212,191,.28),rgba(251,113,133,.18),rgba(250,204,21,.16),rgba(45,212,191,.28))] blur-3xl"
        style={{ transform: "none" }}
      />
      {snippets.map((snippet, index) => (
        <span
          key={snippet}
          className="absolute rounded-full border border-slate-900/10 bg-white/6 px-4 py-2 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/7 dark:text-slate-300"
          style={{ left: `${8 + index * 18}%`, top: `${18 + (index % 3) * 21}%`, opacity: 0.25 }}
        >
          {snippet}
        </span>
      ))}
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const activeDark = stored ? stored === "dark" : prefersDark;
    setDark(activeDark);
    document.documentElement.classList.toggle("dark", activeDark);
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  }

  return (
    <motion.button
      aria-label="Toggle dark mode"
      onClick={toggleTheme}
      className="grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-white/50 text-slate-900 shadow-lg dark:border-white/10 dark:bg-white/10 dark:text-white"
      whileHover={{ scale: 1.08, rotate: 8 }}
      whileTap={{ scale: 0.94 }}
      transition={spring}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </motion.button>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3">
        <a href="#home" className="flex items-center gap-3 rounded-full text-sm font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950">
            GC
          </span>
          <span className="hidden sm:block">Galvin Chikuhwa</span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white/60 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full bg-slate-950 text-white lg:hidden"
          >
            <Menu size={19} />
          </button>
        </div>
      </nav>
      <motion.div
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/25 dark:bg-white/10 lg:hidden",
          !open && "pointer-events-none"
        )}
        initial={false}
        animate={open ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.24 }}
        onClick={() => setOpen(false)}
      />
      <motion.div
        className={cn(
          "fixed left-4 right-4 top-20 z-50 mx-auto max-w-sm rounded-3xl border border-white/30 bg-white/80 backdrop-blur-2xl p-5 shadow-glow dark:border-white/10 dark:bg-slate-950/70 lg:hidden",
          !open && "pointer-events-none"
        )}
        initial={false}
        animate={open ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: -12 }}
        transition={spring}
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="font-mono text-sm">galvin@portfolio:nav$</span>
          <button
            aria-label="Close navigation"
            className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950"
            onClick={() => setOpen(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-3">
          {navItems.map((item) => (
            <a
              key={item}
              onClick={() => setOpen(false)}
              href={`#${item.toLowerCase()}`}
              className="rounded-2xl border border-slate-900/10 px-5 py-4 text-xl font-black dark:border-white/10"
            >
              {item}
            </a>
          ))}
        </div>
      </motion.div>
    </header>
  );
}

function MagneticButton({
  children,
  href,
  primary,
}: {
  children: React.ReactNode;
  href: string;
  primary?: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 13 });
  const springY = useSpring(y, { stiffness: 180, damping: 13 });

  return (
    <motion.a
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={spring}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black",
        primary
          ? "bg-slate-950 text-white shadow-glow dark:bg-white dark:text-slate-950"
          : "border border-slate-900/10 bg-white/60 text-slate-800 dark:border-white/10 dark:bg-white/10 dark:text-white"
      )}
    >
      {children}
    </motion.a>
  );
}

function Hero() {
  const words = useMemo(() => ["Cloud Computing", "FrontEnd Development", "Software Engineering", "IoT and Devices"], []);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setWordIndex((index) => (index + 1) % words.length), 1900);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <section id="home" className="relative flex min-h-screen items-center px-4 pb-20 pt-32 sm:pt-36">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.p variants={riseIn} className="terminal-line font-mono text-sm text-teal-700 dark:text-teal-300">
            galvin@portfolio:~$ init --cloud --iot
          </motion.p>
          <motion.h1
            variants={riseIn}
            className="mt-5 max-w-4xl text-5xl font-black leading-[0.96] text-slate-950 dark:text-white sm:text-7xl lg:text-8xl"
          >
            Galvin Chikuhwa
          </motion.h1>
          <motion.p variants={riseIn} className="mt-5 text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
            BSc Cloud Computing and IoT
          </motion.p>
          <motion.div
            variants={riseIn}
            className="mt-6 inline-flex min-h-14 items-center rounded-full border border-white/40 bg-white/45 px-5 font-mono text-sm shadow-glass dark:border-white/10 dark:bg-black/25"
          >
            <Code2 className="mr-3 text-teal-500" size={18} />
            <span className="terminal-line">{words[wordIndex]}</span>
          </motion.div>
          <motion.p variants={riseIn} className="mt-7 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
            Crafting clean, elegant, and efficient digital experiences.
          </motion.p>
          <motion.div variants={riseIn} className="mt-9 flex flex-wrap gap-3">
            <MagneticButton href="/Galvin_Chikuhwa-CV.pdf" primary>
              <Download size={18} /> Download Resume
            </MagneticButton>
            <MagneticButton href="https://linkedin.com/in/galvin-chikuhwa">
              <Linkedin size={18} />
            </MagneticButton>
            <MagneticButton href="https://wa.link/vvt391">
              <SiWhatsapp size={18} />
            </MagneticButton>
            <MagneticButton href="mailto:chikuhwagalvin0@gmail.com">
              <Mail size={18} />
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          className="glass relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] p-5"
          initial={{ opacity: 0, y: 28, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={softSpring}
          whileHover={{ rotate: 1.5, scale: 1.015 }}
        >
          <div className="absolute inset-x-8 top-8 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-ember" />
            <span className="h-3 w-3 rounded-full bg-signal" />
            <span className="h-3 w-3 rounded-full bg-aurora" />
          </div>
          <div className="grid h-full place-items-center rounded-[1.6rem] border border-white/40 bg-gradient-to-br from-slate-950 via-slate-800 to-teal-800 text-white dark:border-white/10 overflow-hidden">
            <img
              src="/images/profile/profile.jpeg"
              alt="Profile placeholder"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const [active, setActive] = useState(0);

  function shuffle() {
    setActive((index) => (index + 1) % interests.length);
  }

  return (
    <section id="about" className="px-4 py-24">
      <SectionHeading eyebrow="About" title="a little about myself" command="cat about.md" />
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.95fr_1.05fr]">
        <motion.div
          className="glass min-w-0 rounded-3xl p-7 sm:p-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={riseIn}
        >
          <div className="mb-6 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-ember" />
              <span className="h-3 w-3 rounded-full bg-signal" />
              <span className="h-3 w-3 rounded-full bg-aurora" />
            </div>
            <p className="text-lg leading-9 text-slate-700 dark:text-slate-300">
            I am a forward-thinking technologist combining a deep technical foundation in cloud 
            infrastructure and the Internet of Things with a passion for fluid, high-end software 
            development. I bridge the gap between physical hardware data and sleek, accessible 
            consumer interfaces.
          </p>
          <div className="mt-8 flex w-full gap-3 horizontal-scroll overflow-x-auto snap-x snap-mandatory px-4 sm:grid sm:grid-cols-3 sm:overflow-visible sm:snap-none sm:px-0">
            {[
              ["Digital Design", "Creating vector assets and processing creative multimedia layouts using Adobe Illustrator and Adobe Photoshop"],
              ["Photography", "Capturing visual perspectives. It serves as my creative outlet to practice composition, focus, and framing"],
              ["Endurance Running", "Distance running shapes my discipline, consistency, and long-term goal execution under pressure"],
            ].map(([label, value]) => (
              <div key={label} className="snap-start flex-shrink-0 w-[80%] mx-2 rounded-3xl border border-white/30 bg-white/30 p-4 dark:border-white/10 dark:bg-white/5 sm:w-auto sm:mx-0">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-2 font-black">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.button
          type="button"
          onClick={shuffle}
          onMouseEnter={shuffle}
          className="glass relative min-h-[34rem] overflow-hidden rounded-3xl p-7 text-left sm:min-h-[37rem] lg:min-h-[35rem]"
          whileHover={{ scale: 1.01 }}
          transition={spring}
        >
          <p className="font-mono text-sm text-teal-700 dark:text-teal-300">shuffle.gallery --hover</p>
          {interests.map((interest, index) => (
            <motion.div
              key={interest.title}
              className="absolute left-7 right-7 top-20 rounded-3xl border border-white/40 bg-white/60 p-4 shadow-glass dark:border-white/10 dark:bg-slate-900/80 sm:p-5"
              animate={{
                y: index === active ? 0 : 22 + index * 8,
                x: index === active ? 0 : (index - active) * 8,
                rotate: index === active ? 0 : (index - active) * 2,
                scale: index === active ? 1 : 0.92,
                zIndex: index === active ? 10 : 5 - index,
                opacity: index === active ? 1 : 0.42,
              }}
              transition={{ duration: 0 }}
            >
              <div className="mx-auto grid aspect-[4/3] w-full max-w-[22rem] place-items-center rounded-[1.35rem] border border-white/40 bg-gradient-to-br from-slate-950 via-teal-800 to-rose-800 text-white dark:border-white/10 overflow-hidden">
                {interest.image ? (
                  <img src={interest.image} alt={interest.title} className="h-full w-full object-cover" />
                ) : (
                  <Camera size={42} />
                )}
              </div>
              <h3 className="mt-4 text-2xl font-black sm:text-3xl">{interest.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-7">
                Some of my interests and hobbies.
              </p>
            </motion.div>
          ))}
        </motion.button>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section id="tech" className="px-4 py-24">
      <SectionHeading eyebrow="Recently used" title="tools in current rotation" command="tech --recent --limit=5" />
      <motion.div
        className="mx-auto grid grid-cols-2 max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        {recentTech.map((tech) => {
          const Icon = tech.icon;
          return (
            <motion.div
              key={tech.name}
              variants={riseIn}
              whileHover={{ y: -10, scale: 1.035 }}
              transition={spring}
              className="glass group relative overflow-hidden rounded-3xl p-6"
            >
              <div className={cn("absolute inset-x-6 top-0 h-1 rounded-full bg-gradient-to-r", tech.accent)} />
              <Icon className="text-5xl text-slate-900 transition group-hover:scale-110 dark:text-white" />
              <h3 className="mt-8 text-xl font-black">{tech.name}</h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">recently_used=true</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

function Skills() {
  return (
    <motion.section
      id="skills"
      className="px-4 py-24"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0 } } }}
    >
      <SectionHeading eyebrow="Skills" title="technologies i'm familiar with" command="skills --grouped" />
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <motion.div key={group.title} className="glass rounded-3xl p-6" variants={riseIn}>
            <div className="mb-6 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-ember" />
              <span className="h-3 w-3 rounded-full bg-signal" />
              <span className="h-3 w-3 rounded-full bg-aurora" />
            </div>
            <h3 className="text-2xl font-black">{group.title}</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {group.items.map((skill) => {
                const Icon = skillIcons[skill] ?? Rocket;
                return (
                  <motion.span
                    key={skill}
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/60 px-4 py-3 text-sm font-bold dark:border-white/10 dark:bg-white/10"
                    whileHover={{ scale: 1.08, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    transition={spring}
                  >
                    <Icon size={17} /> {skill}
                  </motion.span>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

function Education() {
  return (
    <motion.section
      id="education"
      className="px-4 py-24"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={softSpring}
    >
      <SectionHeading eyebrow="Education" title="my learning timeline" command="timeline --education" />
      <div className="mx-auto max-w-4xl">
        {timeline.map((item, index) => (
          <motion.div
            key={item.title}
            className="relative pl-10"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={spring}
          >
            <div className="absolute bottom-0 left-4 top-0 w-px bg-slate-900/10 dark:bg-white/10" />
            <div className="absolute left-0 top-8 grid h-8 w-8 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <GraduationCap size={16} />
            </div>
            <div className="glass mb-5 rounded-3xl p-6">
              <p className="font-mono text-sm text-teal-700 dark:text-teal-300">{item.level}</p>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                <h3 className="text-2xl font-black">{item.title}</h3>
                <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-bold text-white dark:bg-white dark:text-slate-950">
                  {item.years}
                </span>
              </div>
              <p className="mt-2 font-semibold text-slate-600 dark:text-slate-300">{item.place}</p>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{item.detail}</p>
            </div>
            {index === timeline.length - 1 ? null : <div className="h-2" />}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

function Certifications() {
  const [active, setActive] = useState<string | null>(null);
  const certs = [
    {
      name: "Harvard CS50 AI – Harvard University",
      description: "Advanced foundation in implementing machine learning algorithms, search spaces, and artificial intelligence models in Python.",
      image: "/images/certs/CS50AI.png",
    },
    {
      name: "International Computer Driving License (ICDL)",
      description: "Certified mastery in core computational modules: Computer Essentials, MS Word, MS PowerPoint, and MS Ecxel.",
      image: "/images/certs/ICDL.png",
    },
  ];

  return (
    <section className="px-4 py-24">
      <SectionHeading eyebrow="Certifications" title="my certificates" command="open certs" />
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
        {certs.map((cert, index) => (
          <motion.button
            key={cert.name}
            type="button"
            onClick={() => setActive(cert.name)}
            className="glass text-left rounded-3xl p-5"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={spring}
          >
            <div className="grid aspect-[16/10] place-items-center rounded-3xl border border-white/40 bg-gradient-to-br from-slate-950 via-teal-900 to-rose-900 text-white dark:border-white/10">
              {certs.find(c => c.name === cert.name)?.image ? (
                <img src={certs.find(c => c.name === cert.name)!.image} alt={cert.name} className="w-full h-full object-cover" />
              ) : (
                <Award size={56} />
              )}
            </div>
            <h3 className="mt-5 text-xl font-black">{cert.name}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{cert.description}</p>
          </motion.button>
        ))}
      </div>
      <motion.div
        className={cn(
          "fixed inset-0 z-[80] grid place-items-center bg-slate-950/55 p-4",
          !active && "pointer-events-none"
        )}
        initial={false}
        animate={active ? { opacity: 1 } : { opacity: 0 }}
      >
        <motion.div
          className="glass w-full max-w-2xl rounded-3xl p-6"
          animate={active ? { scale: 1, y: 0 } : { scale: 0.94, y: 24 }}
          transition={spring}
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-2xl font-black">{certs.find(c => c.name === active)?.name}</h3>
            <button
              aria-label="Close certification modal"
              className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950"
              onClick={() => setActive(null)}
            >
              <X size={18} />
            </button>
          </div>
          <div className="mt-6 grid aspect-video place-items-center rounded-3xl bg-slate-950 text-white">
            {certs.find(c => c.name === active)?.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={certs.find(c => c.name === active)!.image} alt={active ?? "certificate"} className="max-h-[72%] object-contain" />
            ) : (
              <Award size={72} />
            )}
          </div>
          <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            {certs.find(c => c.name === active)?.description}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Projects() {
  return (
    <motion.section
      id="projects"
      className="px-4 py-24"
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={softSpring}
    >
      <SectionHeading eyebrow="Projects" title="some stuff i've done" command="projects --featured=3" />
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="glass group rounded-3xl p-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={riseIn}
            whileHover={{ y: -12, rotateX: 4, rotateY: index === 1 ? 0 : index === 0 ? -4 : 4 }}
            transition={spring}
          >
            <div className="grid aspect-[16/11] place-items-center overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-slate-950 via-slate-800 to-teal-700 text-white dark:border-white/10">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Rocket size={54} />
              )}
            </div>
            <h3 className="mt-5 text-2xl font-black">{project.title}</h3>
            <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/45 px-3 py-1 text-xs font-bold dark:bg-white/10">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <a aria-label={`${project.title} live site`} href="#" className="grid h-11 w-11 place-items-center rounded-full border border-slate-900/10 bg-white/50 dark:border-white/10 dark:bg-white/10">
                <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

function Experience() {
  const items = [
    {
      icon: Users,
      title: "Community Service",
      points: ["IT MANAGEMENT | House of ParuChi", "Directed studio IT support, overhauled digital media asset structures, and developed custom internal tools to optimize business resource allocation during a compulsory community service attachment"],
    },
    {
      icon: BriefcaseBusiness,
      title: "Leadership Roles",
      points: ["JUNIOR COUNCILLOR | Harare City Junior Council(2022 - 2023)", "Selected by peers to spearhead the Public Relations committee, directing external communications, public image strategy, and civic advocacy campaigns for the junior council"],
    },
  ];

  return (
    <section id="experience" className="px-4 py-24">
      <SectionHeading eyebrow="Experience" title="service and impact" command="impact --summary" />
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              className="glass rounded-3xl p-7"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={riseIn}
            >
              <Icon className="text-teal-500" size={34} />
              <h3 className="mt-5 text-2xl font-black">{item.title}</h3>
              <div className="mt-5 grid gap-3">
                {item.points.map((point) => (
                  <div key={point} className="rounded-3xl border border-white/30 bg-white/30 p-4 font-semibold dark:border-white/10 dark:bg-white/5">
                    {point}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xrevlkwa", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Formspree submission failed");
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="px-4 py-24">
      <SectionHeading eyebrow="Contact" title="get in touch with me" command="send --message" />
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <div className="glass rounded-3xl p-7">
          <Smartphone className="text-rose-500" size={34} />
          <h3 className="mt-5 text-2xl font-black">Social footprint</h3>
          <div className="mt-6 grid gap-3">
            {[
              ["Email", "mailto:chikuhwagalvin0@gmail.com", Mail],
              ["LinkedIn", "https://linkedin.com/in/galvin-chikuhwa", Linkedin],
              ["GitHub", "https://github.com/galvinchikuhwa", Github],
              ["WhatsApp", "https://wa.link/vvt391", SiWhatsapp],
            ].map(([label, href, Icon]) => (
              <a
                key={String(label)}
                href={String(href)}
                className="flex items-center justify-between rounded-full border border-white/30 bg-white/35 px-5 py-4 font-bold dark:border-white/10 dark:bg-white/5"
              >
                <span className="flex items-center gap-3">
                  {typeof Icon === "function" ? <Icon size={18} /> : null}
                  {label as string}
                </span>
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </div>
        <form onSubmit={submit} className="glass rounded-3xl p-7">
          <div className="mb-6 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-ember" />
              <span className="h-3 w-3 rounded-full bg-signal" />
              <span className="h-3 w-3 rounded-full bg-aurora" />
            </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {["Name", "Email"].map((field) => (
              <label key={field} className="group relative">
                <span className="absolute -top-2 left-4 rounded-full bg-white px-2 text-xs font-bold text-slate-500 transition group-focus-within:text-teal-600 dark:bg-slate-950">
                  {field}
                </span>
                <input
                  required
                  name={field.toLowerCase()}
                  type={field === "Email" ? "email" : "text"}
                  disabled={status === "sending"}
                  className="w-full rounded-3xl border border-slate-900/10 bg-white/45 px-5 py-4 outline-none transition focus:border-teal-400 focus:shadow-glow dark:border-white/10 dark:bg-white/10"
                />
              </label>
            ))}
          </div>
          <label className="group relative mt-5 block">
            <span className="absolute -top-2 left-4 rounded-full bg-white px-2 text-xs font-bold text-slate-500 transition group-focus-within:text-teal-600 dark:bg-slate-950">
              Message
            </span>
            <textarea
              required
              name="message"
              rows={6}
              disabled={status === "sending"}
              className="w-full resize-none rounded-3xl border border-slate-900/10 bg-white/45 px-5 py-4 outline-none transition focus:border-teal-400 focus:shadow-glow dark:border-white/10 dark:bg-white/10"
            />
          </label>
          <input type="hidden" name="_subject" value="New portfolio message for Galvin Chikuhwa" />
          <motion.button
            type="submit"
            disabled={status === "sending"}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-4 font-black text-white dark:bg-white dark:text-slate-950"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={spring}
          >
            <Send size={18} /> {status === "sending" ? "Sending..." : "Send Message"}
          </motion.button>
          <div className="mt-4 min-h-6 font-mono text-sm" role="status" aria-live="polite">
            {status === "sent" ? (
              <span className="text-teal-700 dark:text-teal-300">Message sent. Thanks for reaching out.</span>
            ) : null}
            {status === "error" ? (
              <span className="text-rose-600 dark:text-rose-300">Something went wrong. Please try again.</span>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 pb-8">
      <div className="glass mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 rounded-3xl p-5 text-sm text-slate-600 dark:text-slate-300 sm:flex-row">
        <p className="font-mono">galvin@portfolio:~$ exit</p>
        <p>Designed for recruiters, built for clarity.</p>
      </div>
    </footer>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 320);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      initial={{ opacity: 0, y: 12 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={spring}
      whileHover={{ scale: 1.05 }}
      className="glass fixed right-6 bottom-6 z-60 grid h-12 w-12 place-items-center rounded-full p-2 shadow-glow"
    >
      <ArrowUp size={18} />
    </motion.button>
  );
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -80]);

  return (
    <>
      <LoadingScreen />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6, ease: "easeOut" }}
      >
        <Background />
        <motion.div className="fixed left-0 right-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-teal-400 via-rose-400 to-yellow-300" style={{ scaleX }} />
        <Navbar />
        <main>
          <motion.div style={{ y: heroY }}>
            <Hero />
          </motion.div>
          <About />
          <TechStack />
          <Skills />
          <Education />
          <Certifications />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <ScrollToTop />
      </motion.div>
    </>
  );
}
