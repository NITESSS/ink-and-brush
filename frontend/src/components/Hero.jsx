import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import morning from "../assets/rooms/Morning Light on an Empty Atelier Wall-2.png";
import night from "../assets/rooms/Midnight Collector’s Library Glow-1.png";
import starrynight from "../assets/paintings/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg";

gsap.registerPlugin(useGSAP);

function Hero({ introComplete })  {
  const container = useRef(null);
  const nightRoom = useRef(null);
  const painting = useRef(null);

  useGSAP(() => {
  if (!introComplete) {
    gsap.set(".quote-line, .hero-description", {
      opacity: 0,
    });

    return;
  }

  // Background Animation
  const tl = gsap.timeline({
    repeat: -1,
    yoyo: true,
    repeatDelay: 5,
    delay: 3,
  });

  tl.to(nightRoom.current, {
    opacity: 1,
    duration: 6,
    ease: "sine.inOut",
  });

  // Quote Animation
  gsap.fromTo(
    ".quote-line",
    {
      yPercent: 110,
      opacity: 0,
    },
    {
      yPercent: 0,
      opacity: 1,
      duration: 1.4,
      stagger: 0.25,
      ease: "power3.out",
    }
  );

  // Description Animation
  gsap.fromTo(
    ".hero-description",
    {
      y: 25,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      delay: 0.9,
      ease: "power3.out",
    }
  );

}, {
  scope: container,
  dependencies: [introComplete],
  revertOnUpdate: true,
});

  
  return (
    <section
      ref={container}
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Morning Room */}
      <img
        src={morning}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Night Room */}
      <img
        ref={nightRoom}
        src={night}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-0"
      />

      {/* Navbar Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/20" />

      {/* Left Side Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-transparent" />

      {/* Fixed Painting */}
      <div
        ref={painting}
        className="relative mx-auto mt-32 w-[65%] max-w-[550px] lg:absolute lg:mt-0 lg:top-[44%] lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[35%]"
      >
        <div
          className="p-3 md:p-5"
          style={{
            background:
              "linear-gradient(135deg, #59401d, #d4af66, #705020, #e0bd76, #493217)",
            boxShadow:
              "0 20px 40px rgba(0,0,0,0.55), inset 0 0 10px #28180a",
          }}
        >
          <div className="border-4 border-[#493214] p-1 bg-[#bd9956]">
            <img
              src={starrynight}
              alt="The Starry Night by Vincent van Gogh"
              className="w-full h-auto block"
            />
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 px-8 py-12 text-[#F5F0E8] lg:absolute lg:left-[4%] lg:bottom-[8%] lg:w-[65%] lg:p-0">

        {/* Quote */}
        <h1
          className="text-5xl lg:text-[3.2vw] leading-[1.08] font-medium tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          <div className="overflow-hidden">
            <span className="quote-line block">
              Art enables us to
            </span>
          </div>

          <div className="overflow-hidden">
            <span className="quote-line block">
              find ourselves and
            </span>
          </div>

          <div className="overflow-hidden">
            <span className="quote-line block italic text-[#E2C48D]">
              lose ourselves
            </span>
          </div>

          <div className="overflow-hidden">
            <span className="quote-line block">
              at the same time.
            </span>
          </div>
        </h1>

        {/* Description */}
        <p className="hero-description mt-6 max-w-[360px] text-sm leading-7 font-light text-white/80">
          Thank you for visiting Ink & Brush. Step into a world of
          imagination, explore the creativity of extraordinary
          artists, and discover art that speaks to your soul.
        </p>

      </div>
      
    </section>
  );
}

export default Hero;