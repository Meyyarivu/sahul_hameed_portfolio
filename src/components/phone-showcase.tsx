"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "motion/react";
import Image from "next/image";

const PHONE_COUNT = 3;
const PHONE_SCREENS = [
  { src: "/images/document-keeper-splash.png", alt: "Document Keeper splash screen" },
  { src: "/images/document-keeper-home.png", alt: "Document Keeper home screen showing document categories and recently viewed files" },
  { src: "/images/document-keeper-onboarding.png", alt: "Document Keeper onboarding screen" },
];

export function PhoneMockup({ src = PHONE_SCREENS[1].src, alt = PHONE_SCREENS[1].alt }: { src?: string; alt?: string }) {
  return (
    <div className="mx-auto w-[min(58vw,220px)] rounded-[2.2rem] border border-zinc-400 bg-zinc-900 p-[7px] shadow-[0_24px_70px_-30px_rgba(15,23,42,.24)] transition-transform duration-500 hover:-translate-y-1 sm:w-[220px]">
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.85rem] border border-border bg-white">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 60vw, 440px"
          quality={100}
          unoptimized
          className="object-contain"
          draggable={false}
          priority
        />
        <div className="pointer-events-none absolute left-1/2 top-2 z-10 h-4 w-[32%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

export function PhoneShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const activePhoneRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [dimensions, setDimensions] = useState({ width: 320, phone: 220 });
  const dragX = useMotionValue(0);

  useEffect(() => {
    const stage = stageRef.current;
    const phone = activePhoneRef.current;
    if (!stage || !phone) return;

    const measure = () => {
      setDimensions({
        width: stage.getBoundingClientRect().width,
        phone: phone.getBoundingClientRect().width,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(phone);
    return () => observer.disconnect();
  }, [activeIndex]);

  const step = Math.min(dimensions.phone * 0.82, dimensions.width * 0.44);
  const move = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + PHONE_COUNT) % PHONE_COUNT);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  return (
    <div className="absolute inset-0 z-10">
      <motion.div
        ref={stageRef}
        role="region"
        aria-label="Project screenshot carousel. Use the arrow keys or drag to change screens."
        tabIndex={0}
        onKeyDown={handleKeyDown}
        drag="x"
        dragMomentum={false}
        dragDirectionLock
        dragConstraints={{ left: -130, right: 130 }}
        dragElastic={0.12}
        dragTransition={{ power: 0.2, timeConstant: 260, bounceStiffness: 300, bounceDamping: 26 }}
        onDragEnd={(_, info) => {
          if (info.offset.x < -55 || info.velocity.x < -500) move(1);
          else if (info.offset.x > 55 || info.velocity.x > 500) move(-1);
          animate(dragX, 0, { type: "spring", stiffness: 260, damping: 25 });
        }}
        className="absolute inset-0 cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500/50"
        style={{ x: dragX, perspective: 1000, touchAction: "pan-y" }}
      >
        {Array.from({ length: PHONE_COUNT }, (_, index) => {
          const relative = (index - activeIndex + PHONE_COUNT) % PHONE_COUNT;
          const position = relative === 0 ? 0 : relative === 1 ? 1 : -1;
          const isActive = position === 0;

          return (
            <motion.div
              key={index}
              ref={isActive ? activePhoneRef : undefined}
              role="button"
              tabIndex={isActive ? 0 : -1}
              aria-label={`Show project screen ${index + 1} of ${PHONE_COUNT}${isActive ? ", current screen" : ""}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveIndex(index);
                }
              }}
              animate={{
                x: -dimensions.phone / 2 + position * step,
                scale: isActive ? 1 : 0.82,
                rotateY: isActive ? 0 : position < 0 ? 7 : -7,
                opacity: isActive ? 1 : 0.84,
                zIndex: isActive ? 2 : 1,
              }}
              transition={{ type: "spring", stiffness: 230, damping: 25, mass: 0.8 }}
              className={`absolute left-1/2 top-1/2 origin-center outline-none ${isActive ? "cursor-grab focus-visible:ring-2 focus-visible:ring-blue-500" : "cursor-pointer"}`}
              style={{ y: "-50%", transformStyle: isActive ? "flat" : "preserve-3d" }}
            >
              <PhoneMockup {...PHONE_SCREENS[index]} />
            </motion.div>
          );
        })}
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center gap-2" aria-label="Choose a project screen">
        {Array.from({ length: PHONE_COUNT }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to screen ${index + 1}`}
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
            className={`pointer-events-auto size-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${activeIndex === index ? "scale-125 bg-blue-600" : "bg-zinc-300 hover:bg-blue-300"}`}
          />
        ))}
      </div>
      <span className="sr-only" aria-live="polite">Screen {activeIndex + 1} of {PHONE_COUNT}</span>
    </div>
  );
}
