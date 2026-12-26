import { useState, useRef, useEffect } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HoverSlide from "./HoverSlide";

import featuredArt from "../assets/paintings/Great_Wave_off_Kanagawa.jpg";

gsap.registerPlugin(useGSAP);

const menuData = [
  {
    title: "By Category",
    items: [
      "Abstract",
      "Landscape",
      "Portrait",
      "Modern Art",
      "Traditional",
      "Religious",
    ],
  },
  {
    title: "By Medium",
    items: [
      "Oil Painting",
      "Acrylic",
      "Watercolour",
      "Pencil Sketch",
      "Charcoal",
      "Mixed Media",
    ],
  },
  {
    title: "By Price",
    items: [
      "Under ₹1,000",
      "₹1,000 – ₹5,000",
      "₹5,000 – ₹10,000",
      "₹10,000 – ₹25,000",
      "Above ₹25,000",
    ],
  },
];

function ExploreDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  const wrapper = useRef(null);
  const dropdown = useRef(null);
  const trigger = useRef(null);

  useGSAP(() => {
    gsap.to(dropdown.current, {
      autoAlpha: isOpen ? 1 : 0,
      y: isOpen ? 0 : -15,
      duration: isOpen ? 0.45 : 0.25,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, { dependencies: [isOpen], scope: wrapper });

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event) {
      if (!wrapper.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        trigger.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <li
      ref={wrapper}
      className="flex h-full items-center"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) {
          setIsOpen(false);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      {/* Explore Art Button */}
      <button
        ref={trigger}
        aria-expanded={isOpen}
        aria-controls="explore-menu"
        onClick={() => setIsOpen((previous) => !previous)}
        className="group px-5 py-4 bg-white/5 hover:bg-white/15 rounded-sm cursor-pointer transition-colors duration-300 text-xs font-semibold uppercase whitespace-nowrap"
      >
        <HoverSlide>
          Explore Art

          <ChevronDown
            size={15}
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </HoverSlide>
      </button>

      {/* Mega Menu */}
      <div
        id="explore-menu"
        ref={dropdown}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`absolute top-full left-0 right-0 pt-2 opacity-0 invisible ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="grid grid-cols-4 rounded-md border border-white/20 bg-[#171D1B]/95 backdrop-blur-xl overflow-hidden shadow-2xl">

          {/* Menu Columns */}
          {menuData.map((section) => (
            <div
              key={section.title}
              className="px-10 py-9 border-r border-white/15"
            >
              <h3 className="mb-6 text-xs uppercase tracking-[0.25em] text-[#C9A96E] font-medium">
                {section.title}
              </h3>

              <ul className="space-y-4">
                {section.items.map((item) => (
                  <li key={item}>
                    <button
                      className="group flex items-center gap-2 text-sm text-[#E8E4DC]/80 hover:text-[#C9A96E] transition-colors duration-300 cursor-pointer"
                    >
                      <span className="h-px w-0 bg-[#C9A96E] group-hover:w-5 transition-all duration-300" />

                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Featured Artwork */}
          <div className="p-7">

            <h3 className="mb-5 text-xs uppercase tracking-[0.25em] text-[#C9A96E]">
              Featured Artwork
            </h3>

            <div className="group cursor-pointer">

              <div className="overflow-hidden rounded-sm">
                <img
                  src={featuredArt}
                  alt="The Great Wave off Kanagawa"
                  className="w-full h-40 object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="flex items-center justify-between mt-4">
                <div>
                  <h4 className="font-serif text-lg text-[#E8E4DC]">
                    The Great Wave
                  </h4>

                  <p className="text-xs text-white/50 mt-1">
                    Katsushika Hokusai
                  </p>
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-[#C9A96E] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </li>
  );
}

export default ExploreDropdown;