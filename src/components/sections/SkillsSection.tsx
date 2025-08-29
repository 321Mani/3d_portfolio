"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import Image from 'next/image';
// import { TbApi } from "react-icons/tb";
import { MdOutlineImportantDevices } from "react-icons/md";
import {
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaPython,
  FaBootstrap,
  FaLaravel,
  FaFlask
} from "react-icons/fa";
import {
  SiJavascript,
  SiMongodb,
  SiJquery,
  SiPhp,
  SiAuth0,
  SiGithub,
  SiPostman,
  SiMysql
} from "react-icons/si";

const skillCategories = [
  {
    title: "Technologies",
    skills: [
      { name: "HTML5", icon: <FaHtml5 className="h-8 w-8 text-[#E34F26]" /> },
      { name: "CSS3", icon: <FaCss3Alt className="h-8 w-8 text-[#1572B6]" /> },
      { name: "Bootstarp", icon: <FaBootstrap className="h-8 w-8 text-[#7011f5]" /> },
      { name: "JavaScript", icon: <SiJavascript className="h-8 w-8 text-[#F7DF1E]" /> },
      { name: "jQuery", icon: <SiJquery className="h-8 w-8 text-[#F7DF1E]" /> },
      { 
        name: "AJAX", 
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" width="2500" height="2500" className="h-8 w-8 text-[#F7DF1E]" viewBox="0 0 192.756 192.756"><path fill-rule="evenodd" clip-rule="evenodd" fill="#fff" d="M0 0h192.756v192.756H0V0z"/><path d="M78.833 80.84h8.354l11.804 31.913h-8.577l-1.945-5.722H77.462l-1.989 5.722H67.03L78.833 80.84zm.531 20.023h7.161l-3.492-11.174h-.088l-3.581 11.174zM104.832 104.293s.961 2.407 2.994 2.407c1.9 0 2.965-1.5 2.965-4.585V80.84h8.223v21.812c0 7.151-3.625 10.728-11.051 10.772-4.666.027-7.275-2.922-7.812-4.396l4.681-4.735zM130.633 80.84h8.355l11.803 31.913h-8.576l-1.945-5.722h-11.006l-1.99 5.722h-8.443l11.802-31.913zm.531 20.023h7.16l-3.492-11.174h-.088l-3.58 11.174zM163.652 95.991l-10.3-15.151h9.681l5.305 9.923 5.613-9.923h9.373l-10.213 15.151 11.141 16.762h-9.99l-5.924-10.638-6.453 10.638h-9.461l11.228-16.762z" fill-rule="evenodd" clip-rule="evenodd" fill="#236bb3"/><path fill="none" stroke="#236bb3" stroke-width=".621" stroke-miterlimit="2.613" d="M22.934 120.979L8.504 96.455l13.969-24.679h29.014l13.97 24.679-14.43 24.524H22.934z"/><path fill-rule="evenodd" clip-rule="evenodd" fill="#236bb3" d="M44.886 108.097h9.518L37.44 78.606l-17.269 29.491h9.518l7.751-5.122 7.446 5.122z"/></svg>
        )
      },
      { name: "PHP", icon: <SiPhp className="h-8 w-8 text-[#485d96]" /> },
      { name: "laravel", icon: <FaLaravel className="h-10 w-10 text-blue-200" /> },
      { name: "Python", icon: <FaPython className="h-8 w-8 text-[#3776AB]" /> },
      // { name: "Java", icon: <FaJava className="h-8 w-8 text-[#f89820]" /> },
      // { name: "Prisma", icon: <SiPrisma className="h-8 w-8 text-teal-200" /> },
      // { name: "MariaDB", icon: <SiMariadb className="h-10 w-10 text-cyan-200" /> },
      { name: "MySQL", icon: <SiMysql className="h-10 w-10 text-[#06B6D4]" /> },

    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Auth0", icon: <SiAuth0 className="h-8 w-8 text-white" /> },
      { name: "Git", icon: <FaGitAlt className="h-8 w-8 text-[#F05032]" /> },
      { name: "GitHub", icon: <SiGithub className="h-8 w-8 text-white" /> },
      { name: "Postman", icon: <SiPostman className="h-8 w-8 text-[#ff6c37]" /> },
      {
        name: "Netlify",
        icon: (
          <Image
            src="https://cdn.brandfetch.io/idoW6GB9ca/theme/dark/idMuOMnH1R.svg?c=1bxid64Mup7aczewSAYMX&t=1746443892470"
            alt="Netlify Logo"
            width={32}
            height={32}
          />
        ),
      },
    ],
  },

  {
    title: "Currently Learning",
    skills: [
      { name: "Flask", icon: <FaFlask className="h-10 w-10 text-blue-200" /> },
      { name: "SEO", icon: <MdOutlineImportantDevices className="h-8 w-8 text-rose-400" /> },
      { name: "MongoDB", icon: <SiMongodb className="h-8 w-8 text-[#00684a]" /> },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32 relative bg-gray-950 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-70 sm:opacity-100">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 sm:opacity-25 animate-blob"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-r from-teal-500 to-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 sm:opacity-25 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <SectionHeading title="My Skills" subtitle="Technologies & Expertise" />

        <motion.div
          variants={ containerVariants }
          initial="hidden"
          whileInView="visible"
          viewport={ { once: true, amount: 0.1 } }
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-1 lg:grid-cols-1"
        >
          { skillCategories.map((category) => (
            <motion.div
              key={ category.title }
              variants={ itemVariants }
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-teal-400/50 hover:bg-slate-900"
            >
              <h3 className="mb-6 text-xl font-bold text-slate-100 text-center">
                { category.title }
              </h3>
              {/* <div className="grid lg:grid-cols-5 gap-x-6 gap-y-6 md:grid-cols-5 sm:grid-cols-2"> */}
              <div className="grid gap-x-6 gap-y-6 grid-cols-2 sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-5">
                { category.skills.map((skill) => (
                  <div key={ skill.name } className="flex flex-col items-center justify-center gap-2 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800/70 transition-colors duration-300 group-hover:bg-slate-700/80">
                      { skill.icon }
                    </div>
                    <p className="text-sm font-medium text-slate-300">
                      { skill.name }
                    </p>
                  </div>
                )) }
              </div>
            </motion.div>
          )) }
        </motion.div>
      </div>
    </section>
  );
}
