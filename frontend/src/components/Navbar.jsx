import {
  Search,
  Heart,
  ShoppingCart,
  User,
  ChevronRight,
} from "lucide-react";
import ExploreDropdown from "./ExploreDropdown";
import HoverSlide from "./HoverSlide";

import { useState, useEffect } from "react";
function Navbar() {
  const navLinks = [
    "Home",
    "Explore Art",
    "Artists",
    "Collections",
    "About Us",
  ];
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 80);
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  const icons = [
    { name: "Search", icon: Search },
    { name: "Wishlist", icon: Heart },
    { name: "Cart", icon: ShoppingCart },
    { name: "Profile", icon: User },
  ];

  return (
   <header
  className={`fixed z-50 transition-all duration-500 ease-in-out ${
    scrolled
      ? "top-0 left-0 right-0"
      : "top-5 left-5 right-5"
  }`}
>

      <nav
  className={`flex items-center justify-between h-16 text-[#E8E4DC] transition-all duration-500 ease-in-out ${
    scrolled
      ? "bg-[#171D1B]/85 backdrop-blur-xl border-b border-white/15 shadow-lg"
      : "bg-transparent border border-white/30 rounded-md"
  }`}
>
        {/* Logo */}
        <div className="flex items-center h-full px-7 border-r border-white/30">
          <h1 className="text-2xl font-serif italic whitespace-nowrap">
            Ink & Brush
          </h1>
        </div>

       {/* Navigation Links */}
<ul className="flex items-center h-full gap-1">
  {navLinks.map((link) =>
    link === "Explore Art" ? (
      <ExploreDropdown key={link} />
    ) : (
      <li key={link}>
        <button className="group px-5 py-4 bg-white/5 hover:bg-white/15 rounded-sm cursor-pointer transition-colors duration-300 text-xs font-semibold uppercase whitespace-nowrap">

          <HoverSlide>
            {link}
          </HoverSlide>

        </button>
      </li>
    )
  )}
</ul>
        {/* Right Section */}
        <div className="flex items-center h-full">

          {icons.map(({ name, icon: Icon }) => (
            <button
              key={name}
              aria-label={name}
              className="group flex items-center justify-center h-full px-5 border-l border-white/30 hover:bg-white/10 transition-colors duration-300 cursor-pointer"
            >
              <HoverSlide>
                <Icon size={20} />
              </HoverSlide>
            </button>
          ))}

          {/* Sell Your Art */}
          <div className="flex items-center h-full border-l border-white/30 p-1.5">

            <button className="group flex items-center gap-4 h-full px-4 bg-[#899675] text-[#171D1B] rounded-sm uppercase text-xs font-semibold hover:bg-[#A5B28F] transition-colors duration-300 cursor-pointer whitespace-nowrap">

              <HoverSlide>
                Sell Your Art
              </HoverSlide>

              <span className="bg-[#171D1B] text-white p-1 rounded-sm">
                <HoverSlide>
                  <ChevronRight size={17} />
                </HoverSlide>
              </span>

            </button>

          </div>
        </div>
      </nav>

      {/* Vertical Border Lines */}
      <div
  className={`absolute top-full left-0 h-screen w-px bg-white/25 pointer-events-none transition-opacity duration-500 ${
    scrolled ? "opacity-0" : "opacity-100"
  }`}
/>

<div
  className={`absolute top-full right-0 h-screen w-px bg-white/25 pointer-events-none transition-opacity duration-500 ${
    scrolled ? "opacity-0" : "opacity-100"
  }`}
/>
    </header>
  );
}

export default Navbar;