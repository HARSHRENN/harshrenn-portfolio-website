import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 40; // 🔴 set this to your total frame count
const FRAME_PADDING = 3;

function BoyScroll() {
  const sectionRef = useRef(null);
  const rafRef = useRef(null);
  const [frame, setFrame] = useState(1);

  // ✅ Preload frames
  useEffect(() => {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/boy/ezgif-frame-${String(i).padStart(FRAME_PADDING, "0")}.jpg`;
    }
  }, []);

  // ✅ Scroll → frame logic
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;

      rafRef.current = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const scrollTop = -rect.top;
        const scrollHeight = el.offsetHeight - window.innerHeight;

        const progress = Math.min(
          Math.max(scrollTop / scrollHeight, 0),
          1
        );

        const currentFrame =
          Math.floor(progress * (TOTAL_FRAMES - 1)) + 1;

        setFrame(currentFrame);
        rafRef.current = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[600vh] bg-black"
    >
      {/* FULLSCREEN PINNED IMAGE */}
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        <img
          src={`/boy/ezgif-frame-${String(frame).padStart(FRAME_PADDING, "0")}.jpg`}
          alt="Boy animation"
          className="
            w-full 
            h-full 
            object-cover 
            pointer-events-none 
            select-none
          "
          draggable={false}
        />
      </div>
    </section>
  );
}

export default BoyScroll;
