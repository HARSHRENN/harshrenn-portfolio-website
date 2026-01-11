import { motion, useScroll, useTransform } from 'framer-motion';

const SkillChip = ({ text }) => (
    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm md:text-base font-medium backdrop-blur-md text-gray-300 shadow-sm whitespace-nowrap hover:bg-white/10 transition-colors">
        {text}
    </span>
);

const Section = ({ range, title, subtitle, align = 'center', type = "text", extraClassName = "" }) => {
    const { scrollYProgress } = useScroll();

    const opacity = useTransform(scrollYProgress, range, [0, 1, 1, 0]);
    const y = useTransform(scrollYProgress, range, [50, 0, 0, -50]);
    const scale = useTransform(scrollYProgress, range, [0.9, 1, 1, 0.9]);

    const alignClass =
        align === 'left'
            ? 'items-start justify-center md:pl-20 px-6'  // Strictly Left with padding
            : align === 'right'
                ? 'items-end justify-center md:pr-20 px-6'    // Strictly Right with padding
                : 'items-center justify-center';              // Strictly Center

    return (
        <motion.div
            style={{
                opacity,
                y,
                scale,
                display: useTransform(opacity, v => (v > 0.01 ? 'flex' : 'none')),
            }}
            className={`absolute inset-0 flex flex-col pointer-events-none ${alignClass} ${extraClassName}`}
        >
            {/* Title */}
            {title && (
                <h2 className={`${align === 'center' && type === 'skills' ? 'text-3xl sm:text-5xl md:text-7xl font-extrabold font-["Syne"]' : 'text-xl sm:text-2xl md:text-4xl font-black font-["Syncopate"] uppercase'} tracking-tighter mb-4 md:mb-6 drop-shadow-2xl overflow-hidden`}>
                    <motion.span
                        animate={{
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        style={{ backgroundSize: "200% auto" }}
                        className={`text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white ${align === 'center' && type === 'skills' ? '[-webkit-text-stroke:1px_rgba(255,255,255,0.2)]' : ''}`}
                    >
                        {title}
                    </motion.span>
                </h2>
            )}

            {/* Subtitle */}
            {subtitle && (
                type === "skills" ? (
                    <div className="flex flex-wrap gap-4 justify-center items-center mt-12 max-w-5xl">
                        {subtitle.split('|').map((skill, i) => (
                            <SkillChip key={i} text={skill.trim()} />
                        ))}
                    </div>
                ) : (
                    <div className={`backdrop-blur-xl bg-black/60 p-4 md:p-6 rounded-2xl md:rounded-3xl border border-white/5 shadow-2xl max-w-lg md:max-w-xl ${align === 'right' ? 'text-right' : 'text-left'} text-center mx-auto`}>
                        <p className="text-sm sm:text-base md:text-lg font-normal text-gray-200 font-['Plus_Jakarta_Sans'] leading-relaxed">
                            {subtitle}
                        </p>
                    </div>
                )
            )}
        </motion.div>
    );
};

const Overlay = () => {
    const { scrollYProgress } = useScroll();

    return (
        <div className="absolute inset-0 w-full h-full z-10 font-sans">

            {/* SECTION 1 — INTRO (HIGHLIGHTED) */}
            <Section
                range={[0.02, 0.08, 0.12, 0.18]}
                title="Harshren Bachhav"
                subtitle="Full-Stack Developer | React | Node.js | Flutter | React-Native | REST APIs"
                type="skills"
                align="center"
            />

            {/* SECTION 2 — MERGED CORE STATEMENT */}
            <Section
                range={[0.25, 0.35, 0.55, 0.65]}
                title="Software Engineering for Real World Systems"
                subtitle="I am a Software Engineer who builds real world web and mobile applications.
            I focus on backend systems, APIs, authentication, databases, and performance,
            while delivering clean and reliable user interfaces."
                align="center"
                extraClassName="pt-[30vh]"
            />

            {/* INNOVATIVE SCROLL INDICATOR */}
            <motion.div
                style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 pointer-events-none"
            >
                <span className="text-white/30 text-[10px] md:text-xs font-['Syncopate'] tracking-[0.3em] uppercase">
                    Scroll to explore
                </span>

                {/* Mouse Scroll Animation */}
                <div className="w-[22px] h-[36px] rounded-full border-2 border-white/20 relative">
                    <motion.div
                        animate={{
                            y: [4, 16, 4],
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="w-1 h-2 bg-white/60 rounded-full absolute left-1/2 -translate-x-1/2 top-1"
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default Overlay;
