import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const ScrollyCanvas = ({ children }) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);

    const [images, setImages] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const frameCount = 120; // total frames (0–119)

    // Scroll tracking
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const currentIndex = useTransform(
        scrollYProgress,
        [0, 1],
        [0, frameCount - 1]
    );

    // Load frames
    useEffect(() => {
        const loadImages = async () => {
            const loaded = [];
            const promises = [];

            for (let i = 0; i < frameCount; i++) {
                const p = new Promise((resolve) => {
                    const img = new Image();
                    const frameStr = i.toString().padStart(3, "0");
                    img.src = `/harshren/frame_${frameStr}.webp`;

                    img.onload = () => {
                        loaded[i] = img;
                        resolve();
                    };

                    img.onerror = () => {
                        console.warn(`Frame ${i} failed to load`);
                        resolve();
                    };
                });
                promises.push(p);
            }

            await Promise.all(promises);
            setImages(loaded);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    // Draw frame
    const renderFrame = (index) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        const img = images[index];

        const dpr = window.devicePixelRatio || 1;
        const width = window.innerWidth;
        const height = window.innerHeight;

        // Resize only if needed
        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
            canvas.width = width * dpr;
            canvas.height = height * dpr;
        }

        // 🔑 RESET TRANSFORM (THIS FIXES YOUR ISSUE)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        // Object-fit: cover
        const scale = Math.max(
            width / img.naturalWidth,
            height / img.naturalHeight
        );

        const x = (width - img.naturalWidth * scale) / 2;
        const y = (height - img.naturalHeight * scale) / 2;

        ctx.drawImage(
            img,
            x,
            y,
            img.naturalWidth * scale,
            img.naturalHeight * scale
        );
    };

    // Update frame on scroll
    useMotionValueEvent(currentIndex, "change", (latest) => {
        if (!isLoaded) return;
        const frame = Math.floor(latest);
        requestAnimationFrame(() => renderFrame(frame));
    });

    // Initial frame
    useEffect(() => {
        if (isLoaded) renderFrame(0);
    }, [isLoaded]);

    // Resize handler
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded) {
                renderFrame(Math.floor(currentIndex.get()));
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [isLoaded, currentIndex]);

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-[#121212]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="block w-full h-full"
                    style={{
                        width: "100vw",
                        height: "100vh",
                    }}
                />

                {/* Overlay Content */}
                {children}

                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/60 text-xl font-light">
                        Loading Experience…
                    </div>
                )}
            </div>
        </div>
    );
};

export default ScrollyCanvas;
