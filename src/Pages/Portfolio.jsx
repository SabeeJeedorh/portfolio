
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Mail,
  MoveUpRight,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import portrait from "../assets/mypic.png";

const projects = [
  {
    name: "LitSeek",
    description:
      "A book finder. Search, browse, and come back to the ones you liked.",
    link: "https://lit-seek.netlify.app",
    image: "/assets/project-lits.png",
  },
  {
    name: "Roots n Routes",
    description:
      "A travel site for places across Africa. I worked on the front end with the team.",
    link: "https://github.com/Roots-n-Routes/frontend-repo",
    linkLabel: "View on GitHub",
    image: "/assets/roots.png",
  },
  {
    name: "Zayti Naturals",
    description:
      "A small shop for coconut oil and shea butter. Simple pages, and orders go through WhatsApp.",
    link: "https://zaytis.netlify.app",
    image: "/assets/zayti.png",
  },
  {
    name: "Jido",
    description:
      "A property site. Look through homes, book a viewing, or watch a short tour.",
    link: "https://jidos.netlify.app",
    image: "/assets/jido.png",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Git & GitHub",
  "Flutter",
  "Dart",
  "REST APIs",
  "Responsive Design",
];

const navigation = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Expertise", href: "#expertise" },
  { name: "Contact", href: "#contact" },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ children, dark = false }) {
  return (
    <p
      className={`mb-8 font-sans text-xs font-medium tracking-[0.22em] uppercase ${
        dark ? "text-[#C6AD91]" : "text-[#998875]"
      }`}
    >
      {children}
    </p>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  const progressWidth = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"]
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="overflow-hidden bg-[#F5F1E9] font-sans text-[#171717] selection:bg-[#C6AD91]">

      {/* SCROLL PROGRESS */}

      <motion.div
        style={{ width: progressWidth }}
        className="fixed left-0 top-0 z-[200] h-[3px] bg-[#C6AD91]"
      />

      {/* NAVIGATION */}

      <header className="sticky top-0 z-[100] border-b border-white/10 bg-[#171717] text-[#F5F1E9]">
        <div className="mx-auto flex h-[78px] max-w-[1500px] items-center justify-between px-6 md:px-[7%]">

          <a
            href="#home"
            className="font-serif text-4xl font-medium tracking-[-0.04em]"
          >
            SJ<span className="text-[#C6AD91]">.</span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="font-sans text-sm font-medium text-[#C9C3BB] transition-colors duration-300 hover:text-[#C6AD91]"
              >
                {item.name}
              </a>
            ))}

            <a
              href="#contact"
              className="flex items-center gap-2 border border-[#9E9385] px-5 py-3 font-sans text-sm font-medium transition-all duration-300 hover:bg-[#C6AD91] hover:text-[#171717]"
            >
              Let's talk <ArrowUpRight size={15} />
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/10 bg-[#171717] md:hidden"
            >
              <div className="flex flex-col gap-6 px-7 py-8">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.07 }}
                    className="text-sm text-[#F5F1E9] hover:text-[#C6AD91]"
                  >
                    {item.name}
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}

      <section
        id="home"
        className="relative bg-[#171717] px-6 pb-8 pt-8 text-[#F5F1E9] md:px-[7%]"
      >
        <div className="mx-auto max-w-[1300px]">

          <div className="flex items-center justify-between text-[9px] tracking-[2px] text-[#B7A99A]">
            <span>PORTFOLIO — 2026</span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#A4B49A]" />
              OPEN TO WORK
            </span>
          </div>

          <div className="my-16 grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">

            <div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-7 font-sans text-xs font-medium tracking-[0.28em] text-[#C6AD91]"
              >
                HELLO, I'M SABIA
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 45 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-serif text-[clamp(3.4rem,7vw,6.4rem)] font-medium leading-[0.98] tracking-[-0.035em]"
              >
                I design and
                <br />
                build
                <br />
                <span className="italic text-[#C6AD91]">
                  websites.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="mt-8 max-w-[440px] font-sans text-base font-normal leading-8 text-[#C4BEB6]"
              >
                Front-end developer in Nigeria. I like pages
                that are quiet, clear, and easy to use.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="mt-9 flex flex-wrap items-center gap-7"
              >
                <a
                  href="#projects"
                  className="group flex items-center gap-4 bg-[#F5F1E9] px-6 py-4 font-sans text-sm font-medium text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-[#C6AD91]"
                >
                  See the work
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                <a
                  href="#about"
                  className="flex items-center gap-2 font-sans text-sm text-[#F5F1E9] transition-colors hover:text-[#C6AD91]"
                >
                  About me <ArrowRight size={15} />
                </a>
              </motion.div>
            </div>

            {/* PORTRAIT */}

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="relative mx-auto w-full max-w-[440px] lg:ml-auto"
            >
              <div className="relative h-[470px] overflow-hidden bg-[#302E2B] sm:h-[550px]">
                <motion.img
                  src={portrait}
                  alt="Sabia Sani Jido"
                  className="h-full w-full object-cover object-center"
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 1 }}
                />
              </div>

              <div className="mt-4 flex justify-between text-[9px] tracking-[1.5px] text-[#B7A99A]">
                <span>SABIA SANI JIDO</span>
                <span>NIGERIA</span>
              </div>
            </motion.div>
          </div>

          <div className="flex justify-between border-t border-white/15 pt-5 text-[8px] tracking-[1.5px] text-[#B7A99A]">
            <span>BASED IN NIGERIA</span>
            <a href="#about" className="hover:text-white">
              SCROLL TO EXPLORE ↓
            </a>
            <span className="hidden sm:block">
              DESIGNING WITH INTENTION
            </span>
          </div>
        </div>
      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="px-6 py-24 md:px-[9%] md:py-32"
      >
        <Reveal>
          <SectionLabel>About</SectionLabel>

          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
            <h2 className="font-serif text-5xl font-medium leading-[1.05] tracking-[-0.03em] md:text-7xl">
              A little
              <br />
              about <span className="italic text-[#B49B80]">me.</span>
            </h2>

            <div className="space-y-5 font-sans text-base leading-8 text-[#4E4943]">
              <p>
                I'm Sabia Sani Jido. I studied Computer
                Science at Federal Polytechnic Bauchi, and I
                schooled at AltSchool Africa.
              </p>

              <p>
                I'm an intern at Smartteck, and I'm practicing
                Flutter and Dart. I've also been outreach and
                partnership officer at EmpowerHer Initiative,
                and tech fellow at Wunti Alkhair Foundation. I
                was financial secretary for the computer science
                students at Federal Polytechnic Bauchi.
              </p>

              <p>
                I pay attention to the first screen, the type,
                and whether the page still feels calm on a phone.
                If it does, I'm happy with it.
              </p>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 border-b border-[#C6AD91] pb-2 text-[10px] font-bold tracking-[2px] text-[#171717]"
              >
                WRITE TO ME
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-9 border-t border-[#D7CFC4] pt-9 sm:grid-cols-3">
          {[
            {
              number: "01",
              title: "Based in Nigeria",
              description: "Working with people near and far.",
            },
            {
              number: "02",
              title: "Computer Science",
              description: "ND, HND, and a postgraduate diploma in 2025.",
            },
            {
              number: "03",
              title: "AltSchool Africa",
              description: "Front-end engineering. Project Excellence Award.",
            },
          ].map((item, index) => (
            <Reveal key={item.number} delay={index * 0.12}>
              <div className="border-b border-[#D7CFC4] pb-7 sm:border-b-0 sm:border-r sm:pr-7">
                <span className="text-xs text-[#A18F7D]">
                  {item.number}
                </span>
                <h3 className="mb-3 mt-5 font-serif text-3xl">
                  {item.title}
                </h3>
                <p className="text-xs leading-7 text-[#777068]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}

      <section
        id="projects"
        className="bg-[#171717] px-6 py-24 text-[#F5F1E9] md:px-[9%] md:py-32"
      >
        <Reveal>
          <SectionLabel dark>Work</SectionLabel>

          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-serif text-5xl leading-tight tracking-tight md:text-7xl">
              A few sites
              <br />
              <span className="italic text-[#C6AD91]">
                I've made.
              </span>
            </h2>

            <p className="max-w-[270px] text-xs leading-7 text-[#AAA198]">
              Click through. Most of them are live on Netlify.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-20">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.08}>
              <article>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block overflow-hidden bg-[#302E2B]"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} homepage`}
                    className="h-56 w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02] md:h-[440px]"
                  />
                </a>

                <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <h3 className="font-serif text-4xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-7 text-[#B8B0A7]">
                      {project.description}
                    </p>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-b border-[#C6AD91] pb-1 text-sm text-[#F5F1E9] transition-colors hover:text-[#C6AD91]"
                  >
                    {project.linkLabel || "View project"}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <a
          href="https://github.com/SabeeJeedorh"
          target="_blank"
          rel="noreferrer"
          className="mt-16 inline-flex items-center gap-3 border-b border-[#C6AD91] pb-2 text-xs transition-colors hover:text-[#C6AD91]"
        >
          More on GitHub <FaGithub size={17} />
        </a>
      </section>

      {/* EXPERTISE */}

      <section
        id="expertise"
        className="bg-[#EEE8DE] px-6 py-24 md:px-[9%] md:py-32"
      >
        <Reveal>
          <SectionLabel>Skills</SectionLabel>

          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-serif text-5xl leading-tight md:text-7xl">
              What I
              <br />
              <span className="italic text-[#B49B80]">
                use.
              </span>
            </h2>

            <p className="max-w-[270px] text-xs leading-7 text-[#71685E]">
              The tools I reach for when I'm building a site.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 border-l border-t border-[#D2C7B9] md:grid-cols-3">
          {skills.map((skill, index) => (
            <Reveal key={skill} delay={index * 0.04}>
              <motion.div
                whileHover={{ y: -5, backgroundColor: "#E9E1D5" }}
                className="flex min-h-[120px] flex-col justify-between border-b border-r border-[#D2C7B9] p-5 transition-colors"
              >
                <span className="text-[10px] text-[#A18F7D]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="font-serif text-lg md:text-2xl">
                  {skill}
                </h3>

                <ArrowUpRight
                  size={17}
                  className="self-end text-[#9E8D7C]"
                />
              </motion.div>
            </Reveal>
          ))}
        </div>

      </section>

      {/* JOURNEY */}

      <section className="px-6 py-24 md:px-[9%] md:py-32">
        <Reveal>
          <SectionLabel>Background</SectionLabel>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              label: "Work",
              title: "Smartteck",
              lines: ["Intern"],
              footer: "Mobile apps",
            },
            {
              label: "Work",
              title: "EmpowerHer Initiative",
              lines: ["Outreach and partnership officer"],
              footer: "Outreach and partnerships",
            },
            {
              label: "Work",
              title: "Wunti Alkhair Foundation",
              lines: ["Tech fellow"],
              footer: "Technology",
            },
            {
              label: "Former",
              title: "NACOS, Bauchi chapter",
              lines: ["Financial secretary"],
              footer: "National Association of Computer Science Students",
            },
            {
              label: "School",
              title: "Computer Science",
              lines: [
                "ND and HND, Federal Polytechnic Bauchi",
                "Postgraduate diploma, 2025",
              ],
              footer: "Bauchi",
            },
            {
              label: "School",
              title: "AltSchool Africa",
              lines: [
                "Front-end engineering",
                "Project Excellence Award",
              ],
              footer: "Where I schooled",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                className="min-h-[220px] border border-[#D8CEC2] p-8 transition-colors hover:bg-[#EEE8DE]"
              >
                <span className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#9B8875]">
                  {item.label}
                </span>

                <h3 className="mb-4 mt-6 font-serif text-3xl font-medium tracking-[-0.03em]">
                  {item.title}
                </h3>

                {item.lines.map((line) => (
                  <p
                    key={line}
                    className="font-sans text-base leading-7 text-[#4E4943]"
                  >
                    {line}
                  </p>
                ))}

                <p className="mt-5 font-sans text-sm text-[#8C7D6C]">
                  {item.footer}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="bg-[#171717] px-6 py-24 text-[#F5F1E9] md:px-[9%] md:py-32"
      >
        <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <Reveal>
            <SectionLabel dark>Contact</SectionLabel>

            <h2 className="font-serif text-6xl font-medium leading-[0.95] tracking-[-0.035em] md:text-8xl">
              Write
              <br />
              to me.
            </h2>

            <p className="mt-8 max-w-md font-sans text-base leading-8 text-[#C9C2B8]">
              A new site, a redesign, or a role. Tell me a
              little about it and I'll write back.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              className="flex flex-col gap-6"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const name = String(data.get("name") || "").trim();
                const note = String(data.get("note") || "").trim();
                const subject = encodeURIComponent(
                  name ? `Hello from ${name}` : "Hello"
                );
                const body = encodeURIComponent(
                  `${note}\n\n— ${name || "Someone from your site"}`
                );
                window.location.href = `mailto:sabeeajeedorh@gmail.com?subject=${subject}&body=${body}`;
              }}
            >
              <label className="block">
                <span className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#C6AD91]">
                  Name
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  className="mt-3 w-full border-b border-white/20 bg-transparent py-3 font-serif text-2xl text-[#F5F1E9] outline-none placeholder:text-[#6E675F] focus:border-[#C6AD91]"
                  placeholder="Your name"
                />
              </label>

              <label className="block">
                <span className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#C6AD91]">
                  Note
                </span>
                <textarea
                  name="note"
                  required
                  rows={4}
                  className="mt-3 w-full resize-none border-b border-white/20 bg-transparent py-3 font-sans text-base leading-7 text-[#F5F1E9] outline-none placeholder:text-[#6E675F] focus:border-[#C6AD91]"
                  placeholder="What would you like to make?"
                />
              </label>

              <button
                type="submit"
                className="group mt-2 inline-flex w-fit items-center gap-4 bg-[#F5F1E9] px-7 py-4 font-sans text-sm font-medium text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-[#C6AD91]"
              >
                Send a note
                <MoveUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </form>

            <div className="mt-12 border-t border-white/15">
              {[
                {
                  label: "Email",
                  value: "sabeeajeedorh@gmail.com",
                  href: "mailto:sabeeajeedorh@gmail.com",
                },
                {
                  label: "LinkedIn",
                  value: "Sabia Sani Jido",
                  href: "https://www.linkedin.com/in/sabee-a-jeedorh",
                },
                {
                  label: "GitHub",
                  value: "SabeeJeedorh",
                  href: "https://github.com/SabeeJeedorh",
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-end justify-between gap-6 border-b border-white/15 py-5"
                >
                  <span>
                    <span className="block font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#C6AD91]">
                      {item.label}
                    </span>
                    <span className="mt-1 block font-serif text-2xl font-medium tracking-[-0.03em] text-[#F5F1E9] transition-colors group-hover:text-[#C6AD91]">
                      {item.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="mb-1 shrink-0 text-[#C6AD91] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-[#111111] px-6 py-10 text-[#F5F1E9] md:px-[7%]">
        <div className="flex flex-col items-center justify-between gap-7 md:flex-row">

          <a
            href="#home"
            className="font-serif text-4xl font-medium tracking-[-0.04em]"
          >
            SJ<span className="text-[#C6AD91]">.</span>
          </a>

          <p className="text-[11px] text-[#968D84]">
            Front-end developer
          </p>

          <div className="flex gap-6">
            <a
              href="https://github.com/SabeeJeedorh"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-[#C6AD91]"
            >
              <FaGithub size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/sabee-a-jeedorh"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-[#C6AD91]"
            >
              <FaLinkedin size={19} />
            </a>

            <a
              href="mailto:sabeeajeedorh@gmail.com"
              aria-label="Email"
              className="transition-colors hover:text-[#C6AD91]"
            >
              <Mail size={19} />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-center">
          <a
            href="https://github.com/SabeeJeedorh"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 font-serif text-2xl font-medium tracking-[-0.03em] text-[#F5F1E9] transition-colors hover:text-[#C6AD91] md:text-3xl"
          >
            <FaGithub size={22} />
            github.com/SabeeJeedorh
          </a>
          <p className="mt-6 font-sans text-xs tracking-[0.16em] text-[#847B72]">
            © 2026 SABIA SANI JIDO
          </p>
        </div>
      </footer>
    </main>
  );
}

export default App;
