import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const FRAME_COUNT = 40;
const FRAME_PADDING = 3;

/* ---------------- EXPERIENCE CARD ---------------- */
const ExperienceCard = ({ title, company, period, description, index }) => {
    return (
        <motion.div
            className="relative pl-6 sm:pl-8 md:pl-12 py-3 md:py-4 group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            {/* Timeline Line */}
            <div className="absolute left-[9px] sm:left-[11px] md:left-[15px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-500/20 via-purple-500/40 to-transparent group-last:to-purple-500/0" />

            {/* Timeline Dot */}
            <motion.div
                className="absolute left-[2px] sm:left-[4px] md:left-[8px] top-6 md:top-8 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 rounded-full border-2 border-purple-500 bg-gray-900 z-10 shadow-[0_0_15px_rgba(168,85,247,0.5)] flex items-center justify-center transition-transform duration-300"
                whileHover={{ scale: 1.3 }}
            >
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-purple-400 group-hover:bg-white transition-colors" />
            </motion.div>

            {/* Content Card */}
            <motion.div
                className="backdrop-blur-xl bg-white/[0.03] border border-white/10 p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl md:rounded-2xl transition-all duration-300 hover:bg-white/[0.07] hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/10"
                whileHover={{ x: 5 }}
            >
                <div className="flex flex-col gap-2 mb-3">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors leading-tight">
                            {title}
                        </h3>
                        <span className="text-[10px] sm:text-xs md:text-sm font-bold font-mono text-purple-400 bg-purple-500/10 px-2 sm:px-3 py-1 rounded-full w-fit whitespace-nowrap">
                            {period}
                        </span>
                    </div>
                    <p className="text-sm sm:text-base text-gray-300 font-medium flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 inline-block flex-shrink-0" />
                        <span className="line-clamp-1">{company}</span>
                    </p>
                </div>
                <p className="text-xs sm:text-sm md:text-base text-gray-400 leading-relaxed font-['Plus_Jakarta_Sans']">
                    {description}
                </p>
            </motion.div>
        </motion.div>
    );
};

/* ---------------- EDUCATION CARD ---------------- */
const EducationCard = ({ degree, institution, year, grade, index }) => {
    return (
        <motion.div
            className="relative pl-6 sm:pl-8 md:pl-12 py-3 md:py-4 group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            {/* Timeline Line */}
            <div className="absolute left-[9px] sm:left-[11px] md:left-[15px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-500/20 via-cyan-500/40 to-transparent group-last:to-cyan-500/0" />

            {/* Icon */}
            <motion.div
                className="absolute left-0 sm:left-[2px] top-5 md:top-6 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center z-10 shadow-lg shadow-cyan-500/30 transition-transform duration-300"
                whileHover={{ rotate: 12, scale: 1.1 }}
            >
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
            </motion.div>

            <motion.div
                className="backdrop-blur-xl bg-gradient-to-br from-cyan-900/10 to-blue-900/10 border border-cyan-500/20 p-4 sm:p-5 md:p-6 lg:p-8 rounded-xl md:rounded-2xl transition-all duration-300 hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10"
                whileHover={{ x: 5 }}
            >
                <div className="flex flex-col gap-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                        <h4 className="text-base sm:text-lg md:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors leading-tight">
                            {degree}
                        </h4>
                        {grade && (
                            <span className="shrink-0 text-cyan-300 font-mono text-[10px] sm:text-xs font-bold bg-cyan-900/30 border border-cyan-500/30 px-2 py-1 rounded w-fit">
                                {grade}
                            </span>
                        )}
                    </div>
                    <p className="text-gray-300 text-xs sm:text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 inline-block flex-shrink-0 mt-1.5" />
                        <span>{institution}</span>
                    </p>
                    <span className="text-cyan-400 text-[10px] sm:text-xs font-bold tracking-wide bg-cyan-500/10 px-2 sm:px-3 py-1 rounded-full w-fit">
                        {year}
                    </span>
                </div>
            </motion.div>
        </motion.div>
    );
};

const ScrollAnimation = () => {
    const canvasRef = useRef(null);
    const mobileCanvasRef = useRef(null);
    const containerRef = useRef(null);
    const [images, setImages] = useState([]);
    const [currentFrame, setCurrentFrame] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Smooth scroll physics
    const smoothProgress = useSpring(scrollYProgress, {
        mass: 0.1,
        stiffness: 100,
        damping: 20
    });

    // Desktop animations - parallax effect
    const textY = useTransform(smoothProgress, [0, 1], ["0%", "-15%"]);
    const canvasY = useTransform(smoothProgress, [0, 1], ["-20%", "110%"]);
    const canvasScale = useTransform(smoothProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
    const canvasOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);

    // Mobile animation - boy moves DOWN as text goes UP
    const mobileCanvasY = useTransform(smoothProgress, [0, 1], ["-30%", "130%"]);

    // Check for mobile layout
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', checkMobile);
        checkMobile();
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    /* -------- PRELOAD FRAMES -------- */
    useEffect(() => {
        const imgs = [];
        let loaded = 0;
        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            img.src = `/boy/ezgif-frame-${String(i).padStart(FRAME_PADDING, "0")}.jpg`;
            img.onload = () => {
                loaded++;
                if (loaded === FRAME_COUNT) setImages(imgs);
            };
            imgs.push(img);
        }
    }, []);

    /* -------- SCROLL CONTROL -------- */
    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current || images.length === 0) return;
            const rect = containerRef.current.getBoundingClientRect();
            const scrollHeight = containerRef.current.offsetHeight - window.innerHeight;
            let progress = -rect.top / scrollHeight;
            progress = Math.max(0, Math.min(1, progress));
            setCurrentFrame(Math.floor(progress * (FRAME_COUNT - 1)));
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [images]);

    /* -------- CANVAS DRAW -------- */
    const drawCanvas = (canvas) => {
        if (!canvas || images.length === 0) return;
        const ctx = canvas.getContext("2d");
        const img = images[currentFrame];
        if (!img) return;

        const dpr = window.devicePixelRatio || 1;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.scale(dpr, dpr);
        }

        ctx.clearRect(0, 0, width, height);

        // Proper cover scaling
        const scale = Math.max(width / img.width, height / img.height) * 1.15;
        const x = (width - img.width * scale) / 2;
        const y = (height - img.height * scale) / 2;

        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    useEffect(() => {
        if (isMobile && mobileCanvasRef.current) {
            drawCanvas(mobileCanvasRef.current);
        } else if (!isMobile && canvasRef.current) {
            drawCanvas(canvasRef.current);
        }
    }, [currentFrame, images, isMobile]);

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

    /* ================= RENDER ================= */
    return (
        <div id="about" ref={containerRef} className="relative bg-black min-h-[250vh] lg:min-h-[350vh] overflow-hidden">

            {/* Background Effects - Contained to this section only */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {/* Gradient orbs */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full blur-3xl bg-purple-600/10"
                    animate={{
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full blur-3xl bg-cyan-600/10"
                    animate={{
                        x: [0, -50, 0],
                        y: [0, 30, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                />
                {/* Noise texture */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
            </div>

            {/* ---------------- MOBILE BACKGROUND CANVAS ---------------- */}
            <div className="lg:hidden absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden flex items-center justify-center">
                <motion.div
                    className="relative w-[380px] sm:w-[460px] aspect-[9/16] rounded-2xl overflow-hidden opacity-70"
                    style={{ y: mobileCanvasY }}
                >
                    <canvas ref={mobileCanvasRef} className="w-full h-full object-cover" />
                </motion.div>
            </div>

            {/* ---------------- MAIN CONTAINER ---------------- */}
            <div className="relative min-h-screen w-full flex flex-col lg:flex-row items-start lg:items-center justify-center lg:justify-between px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 z-10">

                {/* LEFT SIDE - Scrolling Content */}
                <div className="relative w-full lg:w-[52%] xl:w-1/2 min-h-screen flex items-start pt-32 pb-10 lg:pt-48 lg:pb-20 lg:items-start">
                    <motion.div
                        style={!isMobile ? { y: textY } : {}}
                        className="w-full max-w-2xl space-y-12 sm:space-y-14 md:space-y-16 lg:space-y-20"
                    >
                        {/* Experience Section */}
                        <section>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="pl-6 sm:pl-8 md:pl-12 mb-6 md:mb-8 lg:mb-10"
                            >
                                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white tracking-tight font-['Syncopate'] uppercase overflow-hidden">
                                    <motion.span
                                        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                        style={{ backgroundSize: "200% auto" }}
                                        className="bg-clip-text"
                                    >
                                        Experience
                                    </motion.span>
                                </h2>
                            </motion.div>
                            <div className="space-y-1 md:space-y-2">
                                {experiences.map((exp, i) => (
                                    <ExperienceCard key={i} {...exp} index={i} />
                                ))}
                            </div>
                        </section>

                        {/* Education Section */}
                        <section>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="pl-6 sm:pl-8 md:pl-12 mb-6 md:mb-8 lg:mb-10"
                            >
                                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white tracking-tight font-['Syncopate'] uppercase overflow-hidden">
                                    <motion.span
                                        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                                        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                        style={{ backgroundSize: "200% auto" }}
                                        className="bg-clip-text"
                                    >
                                        Education
                                    </motion.span>
                                </h2>
                            </motion.div>
                            <div className="space-y-1 md:space-y-2">
                                {education.map((edu, i) => (
                                    <EducationCard key={i} {...edu} index={i} />
                                ))}
                            </div>
                        </section>

                        {/* Bottom spacer for smooth scroll end */}
                        <div className="h-20 lg:h-32" />
                    </motion.div>
                </div>

                {/* RIGHT SIDE - Canvas (Desktop Only - Sticky) */}
                <div className="hidden lg:flex w-[45%] xl:w-1/2 justify-center items-center h-screen sticky top-0">
                    <motion.div
                        style={{
                            y: canvasY,
                            scale: canvasScale,
                            opacity: canvasOpacity
                        }}
                        className="relative"
                    >
                        <div className="relative w-[320px] lg:w-[420px] xl:w-[480px] aspect-[9/16] rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border border-white/20 shadow-2xl bg-[#0a0a0a]">
                            <canvas ref={canvasRef} className="w-full h-full object-cover" />

                            {/* Loader */}
                            {images.length < FRAME_COUNT && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
                                    <motion.div
                                        className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    />
                                    <p className="text-white text-sm mt-3 font-medium">Loading...</p>
                                </div>
                            )}

                            {/* Inner glow */}
                            <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] rounded-[2rem] lg:rounded-[2.5rem] pointer-events-none" />

                            {/* Outer glow */}
                            <div className="absolute inset-0 shadow-[0_0_80px_rgba(139,92,246,0.3)] rounded-[2rem] lg:rounded-[2.5rem] pointer-events-none" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ScrollAnimation;