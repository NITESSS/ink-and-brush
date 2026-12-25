import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function OpeningAnimation({ onComplete }) {
  const container = useRef(null);
  const logo = useRef(null);
  const line = useRef(null);
  const creator = useRef(null);

  useGSAP(() => {
    const paths = logo.current.querySelectorAll("path");

   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  onComplete();
  return;
}

    paths.forEach((path) => {
      const length = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
    });

    const tl = gsap.timeline();

    // Handwriting Animation
    tl.to(paths, {
      strokeDashoffset: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power2.inOut",
    });

    // Creator Name Animation
    tl.fromTo(
      creator.current,
      {
        opacity: 0,
        y: 15,
        letterSpacing: "0.2em",
      },
      {
        opacity: 1,
        y: 0,
        letterSpacing: "0.5em",
        duration: 0.9,
        ease: "power3.out",
      },
      "-=0.3"
    );

    // Golden Line Animation
    tl.fromTo(
      line.current,
      {
        scaleX: 0,
        opacity: 0,
      },
      {
        scaleX: 1,
        opacity: 1,
        duration: 1,
        ease: "power3.inOut",
      },
      "-=0.7"
    );

    // Fade Out Animation
    tl.to([logo.current, creator.current, line.current], {
      opacity: 0,
      y: -20,
      duration: 0.6,
      delay: 0.5,
      ease: "power2.inOut",
    });

    // Homepage Reveal
    tl.to(
      container.current,
      {
        yPercent: -100,
        duration: 1.2,
        ease: "power4.inOut",
        onComplete: () => {
  onComplete();
},
      },
      "-=0.2"
    );

  }, { scope: container });

  return (
    <div
      ref={container}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#171D1B]"
      aria-hidden="true"
    >
      {/* Handwritten Logo */}
      <svg
        ref={logo}
        viewBox="0 0 600 180"
        className="w-[80%] max-w-[550px]"
        fill="none"
        stroke="#E8DFD2"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* I */}
        <path d="M25 50 Q70 15 115 35 M85 30 L50 130 Q30 150 20 135 Q15 120 75 120" />

        {/* n */}
        <path d="M78 125 L95 78 L80 122 Q115 60 125 85 Q128 95 115 120 Q115 135 145 105" />

        {/* k */}
        <path d="M138 130 L175 30 Q185 12 190 25 Q195 45 150 95 M150 105 Q185 65 190 82 Q195 95 157 105 Q175 150 207 108" />

        {/* & */}
        <path d="M280 125 Q220 75 245 50 Q270 27 273 53 Q275 70 235 95 Q205 122 235 135 Q260 145 290 80" />

        {/* B */}
        <path d="M310 130 L345 35 M305 62 Q340 15 385 35 Q425 58 345 85 Q415 70 390 112 Q365 145 305 130" />

        {/* r */}
        <path d="M393 125 L410 80 L400 110 Q425 65 438 85" />

        {/* u */}
        <path d="M440 85 Q405 160 459 112 L475 82 Q450 148 490 110" />

        {/* s */}
        <path d="M518 83 Q493 65 486 94 Q486 103 505 110 Q525 130 490 135 Q475 130 485 120" />

        {/* h */}
        <path d="M520 130 L553 35 Q568 12 570 35 Q570 55 532 95 L520 125 Q560 60 565 90 Q565 100 553 120 Q550 140 588 110" />

        {/* Signature Underline */}
        <path d="M80 158 Q290 125 535 150" />
      </svg>

      {/* Creator Name */}
      <p
        ref={creator}
        className="mt-3 text-xs md:text-sm uppercase tracking-[0.5em] text-[#C9A96E] opacity-0"
        style={{ fontFamily: "'Manrope', sans-serif" }}
      >
        By Nitesh
      </p>

      {/* Golden Loading Line */}
      <div
        ref={line}
        className="mt-6 h-px w-40 origin-center bg-[#C9A96E] opacity-0"
      />
    </div>
  );
}

export default OpeningAnimation;