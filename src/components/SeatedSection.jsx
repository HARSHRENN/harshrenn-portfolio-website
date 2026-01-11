import { useEffect } from "react";

const SeatedSection = () => {
    useEffect(() => {
        // Add Google Font for the impact text
        const link = document.createElement("link");
        link.href =
            "https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600&display=swap";
        link.rel = "stylesheet";
        document.head.appendChild(link);

        return () => {
            document.head.removeChild(link);
        };
    }, []);

    return (
        <div className="relative w-full min-h-screen bg-[#F4F4F4] text-black overflow-hidden font-['Inter'] selection:bg-black selection:text-white">
            {/* --- SVG Filters for 'Boiling' Effect --- */}
            <svg className="hidden">
                <defs>
                    <filter id="noise">
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.8"
                            numOctaves="3"
                            stitchTiles="stitch"
                            result="noise"
                        >
                            <animate
                                attributeName="baseFrequency"
                                values="0.8;0.85;0.9;0.8"
                                dur="0.5s"
                                repeatCount="indefinite"
                            />
                        </feTurbulence>
                        <feColorMatrix
                            in="noise"
                            type="matrix"
                            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
                            result="coloredNoise"
                        />
                        <feComposite operator="in" in="SourceGraphic" in2="coloredNoise" />
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="noise"
                            scale="12"
                            xChannelSelector="R"
                            yChannelSelector="G"
                        />
                    </filter>
                </defs>
            </svg>

            {/* --- Header --- */}
            <header className="absolute top-0 left-0 w-full p-6 md:p-10 flex justify-between items-start z-10">
                <h1 className="text-4xl md:text-5xl font-['Anton'] tracking-tighter uppercase">
                    Seated
                </h1>

                <div className="flex items-center gap-4 md:gap-6">
                    <div className="relative group cursor-pointer">
                        <span className="text-xl md:text-2xl font-bold uppercase z-10 relative">
                            Connect
                        </span>
                        {/* Hand-drawn circle SVG */}
                        <svg
                            className="absolute -top-2 -left-4 w-[140%] h-[160%] pointer-events-none"
                            viewBox="0 0 100 60"
                            preserveAspectRatio="none"
                        >
                            <path
                                d="M5,30 C5,10 25,5 50,5 C80,5 95,15 95,30 C95,45 80,55 50,55 C20,55 5,45 5,30"
                                fill="none"
                                stroke="black"
                                strokeWidth="2"
                                strokeDasharray="300"
                                strokeDashoffset="300"
                                className="animate-[draw_1s_ease-out_forwards]"
                                style={{ strokeLinecap: "round", strokeLinejoin: "round" }}
                            />
                        </svg>
                    </div>
                    <span className="text-xl md:text-2xl font-bold uppercase cursor-pointer hover:underline">
                        Menu
                    </span>
                </div>
            </header>

            {/* --- Main Content --- */}
            <main className="relative z-0 flex flex-col justify-between min-h-screen pt-32 pb-0">
                {/* Center Text */}
                <div className="flex-grow flex flex-col items-center justify-start px-6 text-center max-w-5xl mx-auto mt-10 md:mt-20">
                    <p className="text-lg md:text-2xl font-medium leading-relaxed tracking-tight">
                        SEATED is a creative culinary factory that crafts one-of-a-kind
                        experiences around the world. We bridge the gap between you and your
                        guests, transforming your values and philosophy into edible
                        storytelling. Our team of passionate artisans curates memorable
                        personal, corporate, and brand events — cultivating deeper emotional
                        resonance through all five senses.
                    </p>
                </div>

                {/* Stats Row */}
                <div className="w-full px-4 md:px-10 flex flex-wrap justify-between items-end text-xs md:text-sm font-bold uppercase tracking-wide mb-2 md:mb-4">
                    <span>50+ Countries Visited</span>
                    <span className="hidden md:block">
                        12+ Years of Providing True Hospitality
                    </span>
                    <span>100+ Collaborations</span>
                </div>

                {/* --- MASSIVE HERO TEXT --- */}
                <div className="w-full relative flex justify-center items-end leading-none overflow-hidden select-none -mb-4 md:-mb-10">
                    <div className="flex font-['Anton'] text-[25vw] md:text-[28vw] tracking-tighter">
                        {/* S - Solid */}
                        <span className="text-black">S</span>

                        {/* EAT - Texture/Boiling Effect */}
                        <div className="relative flex">
                            {/* Base text for layout */}
                            <span className="opacity-0">EAT</span>

                            {/* Animated Textured Layer */}
                            <span
                                className="absolute top-0 left-0 text-black/90 w-full h-full"
                                style={{
                                    filter: "url(#noise)",
                                    backgroundImage: "url('https://www.transparenttextures.com/patterns/stardust.png')", // Fallback noise if filter fails visual check
                                    WebkitBackgroundClip: "text",
                                    // backgroundClip: "text",
                                    // color: "transparent" 
                                    // Note: The filter does the heavy lifting, we keep it black for the 'ink' look
                                }}
                            >
                                EAT
                            </span>

                            {/* Scribble Overlay (Simulated with absolute positioned svg texture or css mask if needed, but filter is best) */}
                            {/* We use a second layer with a slightly different filter or opacity for depth */}
                            <span className="absolute top-0 left-0 text-black opacity-50 mix-blend-multiply"
                                style={{
                                    filter: "url(#noise)",
                                    transform: "scale(1.02)"
                                }}>
                                EAT
                            </span>
                        </div>

                        {/* ED - Solid */}
                        <span className="text-black">ED</span>
                    </div>
                </div>
            </main>

            <style jsx>{`
        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
        </div>
    );
};

export default SeatedSection;
