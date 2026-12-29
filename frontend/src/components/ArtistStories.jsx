import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import artistStories from "../data/artistStories";
import studio from "../assets/artist-studios.png";

function ArtistStories() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const artist = artistStories[index];
  const content = useRef(null);

useGSAP(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  gsap.fromTo(
    ".artist-text",
    {
      opacity: 0,
      y: 30,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
    }
  );
}, {
  scope: content,
  dependencies: [index],
  revertOnUpdate: true,
});

  function nextArtist() {
    setIndex((prev) => (prev + 1) % artistStories.length);
    setExpanded(false);
  }

  function previousArtist() {
    setIndex(
      (prev) => (prev - 1 + artistStories.length) % artistStories.length
    );
    setExpanded(false);
  }

  return (
    <section className="relative mx-5 my-5 rounded-xl bg-[#7A8B69] px-[6%] py-16 text-[#121712]">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left Side - Artist Image */}
        <div className="relative aspect-[4/5] w-full max-w-[500px] mx-auto overflow-hidden rounded-lg bg-[#171C1C]">

          {artistStories.map((item, i) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: `url(${studio})`,
                backgroundSize: "200% 200%",
                backgroundPosition: item.position,
              }}
            />
          ))}

        </div>

        {/* Right Side - Artist Details */}
        <div>

          <p className="text-xs uppercase tracking-[0.4em] mb-8">
            Stories by Artists
          </p>

          <div className="w-full h-px bg-black/25 mb-10" />

          <div ref={content} aria-live="polite">

            <h2 className="artist-text text-5xl md:text-7xl font-serif">
  {artist.name}
</h2>

            <p className="mt-4 text-sm uppercase tracking-widest">
              {artist.city} • {artist.medium}
            </p>

            <h3 className="mt-10 text-3xl md:text-4xl italic font-serif leading-tight">
              “{artist.quote}”
            </h3>

            <p className="mt-6 max-w-lg text-base leading-7">
              {artist.description}
            </p>

            {expanded && (
              <p className="mt-4 max-w-lg text-base leading-7">
                {artist.story}
              </p>
            )}
            <p
  className="artist-text mt-6 text-5xl text-[#171C1C]"
  style={{ fontFamily: "'Allura', cursive" }}
>
  {artist.name}
</p>
          </div>

          {/* Read More Button */}
          <button
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="group mt-8 flex items-center gap-5 border border-[#171C1C] px-6 py-4 text-xs uppercase tracking-wider hover:bg-[#171C1C] hover:text-[#E8DFD2] transition-colors duration-300 cursor-pointer"
          >
            {expanded ? "Show Less" : "Read Full Story"}

            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </button>

          {/* Navigation */}
          <div className="flex items-center gap-6 mt-12">

            <button
              onClick={previousArtist}
              aria-label="Previous Artist"
              className="p-4 rounded-full border border-black/40 hover:bg-[#171C1C] hover:text-white transition-colors duration-300 cursor-pointer"
            >
              <ArrowLeft size={20} />
            </button>

            <span className="text-sm tracking-widest">
              {String(index + 1).padStart(2, "0")}
              {" / "}
              {String(artistStories.length).padStart(2, "0")}
            </span>

            <button
              onClick={nextArtist}
              aria-label="Next Artist"
              className="p-4 rounded-full border border-black/40 hover:bg-[#171C1C] hover:text-white transition-colors duration-300 cursor-pointer"
            >
              <ArrowRight size={20} />
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}

export default ArtistStories;