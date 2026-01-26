import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValue } from "framer-motion";

/* ---------------- SPOTLIGHT & TILT WRAPPER ---------------- */
const SpotlightCard = ({ children, className = "" }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <div
            className={`group relative border border-white/10 bg-gray-900/50 overflow-hidden rounded-xl ${className}`}
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(147, 51, 234, 0.15),
              transparent 80%
            )
          `,
                }}
            />
            <div className="relative h-full">{children}</div>
        </div>
    );
};

/* ---------------- EXPERIENCE CARD ---------------- */
const ExperienceCard = ({ title, company, period, description, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="flex gap-4 md:gap-6 relative pl-4 md:pl-0 sm:ml-0 group"
        >
            {/* Timeline for Desktop */}
            <div className="hidden md:flex flex-col items-center">
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, type: "spring" }}
                    className="w-3 h-3 rounded-full bg-purple-500 shadow-[0_0_10px_#a855f7]"
                />
                <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="w-0.5 bg-gradient-to-b from-purple-500/50 to-transparent flex-1 mt-2"
                />
            </div>

            <SpotlightCard className="flex-1 p-6 md:p-8 backdrop-blur-md bg-black/40 hover:bg-black/60 transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                        <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
                            {title}
                        </h3>
                        <p className="text-purple-400 font-medium text-sm md:text-base mt-1">
                            {company}
                        </p>
                    </div>
                    <span className="text-xs font-mono text-gray-400 bg-white/5 py-1 px-3 rounded-full border border-white/10 w-fit">
                        {period}
                    </span>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                    {description}
                </p>
            </SpotlightCard>
        </motion.div>
    );
};

/* ---------------- EDUCATION CARD ---------------- */
const EducationCard = ({ degree, institution, year, grade, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, filter: "blur(10px)", x: 20 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="flex gap-4 md:gap-6 relative group"
        >
            {/* Timeline for Desktop */}
            <div className="hidden md:flex flex-col items-center">
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2, type: "spring" }}
                    className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"
                />
                <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="w-0.5 bg-gradient-to-b from-cyan-500/50 to-transparent flex-1 mt-2"
                />
            </div>

            <SpotlightCard className="flex-1 p-6 md:p-8 backdrop-blur-md bg-black/40 hover:bg-black/60 transition-colors border-cyan-500/20">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                        <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {degree}
                        </h3>
                        <p className="text-cyan-400 font-medium text-sm md:text-base mt-1">
                            {institution}
                        </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <span className="text-xs font-mono text-gray-400 bg-white/5 py-1 px-3 rounded-full border border-white/10 w-fit">
                            {year}
                        </span>
                        {grade && (
                            <span className="text-[10px] font-bold text-cyan-200 bg-cyan-500/10 py-0.5 px-2 rounded">
                                {grade}
                            </span>
                        )}
                    </div>
                </div>
            </SpotlightCard>
        </motion.div>
    );
};

/* ---------------- MAIN COMPONENT ---------------- */
const ScrollAnimation = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Parallax
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

    /* ================= DATA ================= */
    const experiences = [
        {
            title: "Software Developer Intern",
            company: "Troves Corporation · On-site · Thane",
            period: "JUN 2024 – MAR 2025",
            description: "Built production Flutter modules including employee onboarding, attendance tracking, and authentication. Integrated Firebase Authentication and Realtime Database for secure, real-time data handling."
        },
        {
            title: "Software Engineer Intern",
            company: "Level Up Technologies · Remote",
            period: "JUN 2024 – SEP 2024",
            description: "Worked on web development tasks using HTML, CSS, and JavaScript. Assisted in building responsive layouts and improving frontend functionality."
        }
    ];

    const education = [
        {
            degree: "Bachelor of Engineering – CSD",
            institution: "New Horizon Institute of Technology and Management, Mumbai University",
            year: "2021 – 2025",
            grade: "CGPA: 7.0"
        },
        {
            degree: "Higher Secondary Certificate (HSC)",
            institution: "MH High School Junior College, Maharashtra State Board",
            year: "2019 – 2021",
            grade: "85%"
        },
        {
            degree: "Secondary School Certificate (SSC)",
            institution: "BSM English Medium High School, Maharashtra State Board",
            year: "2019",
            grade: "71.20%"
        }
    ];

    return (
        <section ref={containerRef} className="relative bg-black py-24 md:py-32 overflow-hidden" id="about">
            {/* Background Ambience */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-purple-900/10 to-transparent blur-[120px]" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-900/10 blur-[100px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                    {/* EXPERIENCE COLUMN */}
                    <motion.div style={{ y: y1 }} className="space-y-12">
                        <div className="mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold font-['Syncopate'] text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-white tracking-tighter uppercase">
                                Experience
                            </h2>
                            <div className="h-1 w-20 bg-purple-500 mt-4 rounded-full" />
                        </div>
                        <div className="space-y-8">
                            {experiences.map((exp, i) => (
                                <ExperienceCard key={i} {...exp} index={i} />
                            ))}
                        </div>
                    </motion.div>

                    {/* EDUCATION COLUMN */}
                    <motion.div style={{ y: y2 }} className="space-y-12">
                        <div className="mb-12 lg:text-right flex flex-col items-start lg:items-end">
                            <h2 className="text-4xl md:text-5xl font-bold font-['Syncopate'] text-transparent bg-clip-text bg-gradient-to-l from-cyan-400 to-white tracking-tighter uppercase">
                                Education
                            </h2>
                            <div className="h-1 w-20 bg-cyan-500 mt-4 rounded-full" />
                        </div>
                        <div className="space-y-8">
                            {education.map((edu, i) => (
                                <EducationCard key={i} {...edu} index={i} />
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ScrollAnimation;