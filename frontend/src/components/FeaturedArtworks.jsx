import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import ArtworkCard from "./ArtworkCard";
import artworks from "../data/artworks";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function FeaturedArtworks() {
  const section = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.from(".section-heading", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section.current,
        start: "top 80%",
        once: true,
      },
    });

    gsap.from(".artwork-card", {
      opacity: 0,
      y: 80,
      duration: 1.2,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".artwork-grid",
        start: "top 85%",
        once: true,
      },
    });

  }, { scope: section });

  return (
    <section
  ref={section}
  className="relative mx-5 my-5 rounded-xl bg-[#7A8B69] px-[5%] pt-20 pb-10 overflow-hidden text-[#171C1C]"
>

      {/* Section Heading */}
      <div className="section-heading mb-16 text-center">

        <p className="mb-5 text-xs uppercase tracking-[0.4em] 	text-[#101510]">
          Discover Our Collection
        </p>

        <h2
          className="text-5xl md:text-7xl text-[#171D1B] tracking-tight"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Featured <span className="italic">Artworks</span>
        </h2>

        <p className="mt-5 text-base 	text-[#101510]">
          A curated selection of extraordinary art.
        </p>

        <div className="mx-auto mt-8 h-px w-24 bg-[#303D29]" />

      </div>

      {/* Artwork Cards */}
      <div className="artwork-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-12">

        {artworks.map((artwork) => (
          <div key={artwork.id} className="artwork-card">
            <ArtworkCard artwork={artwork} />
          </div>
        ))}

      </div>

      {/* View All Button */}
      <div className="mt-16 flex justify-center">

        <button
          className="group flex items-center gap-5 border border-[#171D1B] px-8 py-4 text-sm uppercase tracking-wider text-[#171D1B] hover:bg-[#171D1B] hover:text-[#F5F2EB] transition-all duration-500 cursor-pointer"
        >
          View All Artworks

          <ArrowUpRight
            size={20}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </button>

      </div>

    </section>
  );
}

export default FeaturedArtworks;