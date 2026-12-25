import {
  Search,
  Heart,
  ShoppingCart,
  User,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import HoverSlide from "./HoverSlide";

function Navbar() {
  const navLinks = [
    "Home",
    "Explore Art",
    "Artists",
    "Collections",
    "About Us",
  ];

  const icons = [
    { name: "Search", icon: Search },
    { name: "Wishlist", icon: Heart },
    { name: "Cart", icon: ShoppingCart },
    { name: "Profile", icon: User },
  ];

  return (
    <header className="fixed top-5 left-5 right-5 z-50">

      <nav className="flex items-center justify-between h-16 border border-white/30 rounded-md bg-transparent text-[#E8E4DC]">

        {/* Logo */}
        <div className="flex items-center h-full px-7 border-r border-white/30">
          <h1 className="text-2xl font-serif italic whitespace-nowrap">
            Ink & Brush
          </h1>
        </div>

        {/* Navigation Links */}
        <ul className="flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link}>
              <button className="group px-5 py-4 bg-white/5 hover:bg-white/15 rounded-sm cursor-pointer transition-colors duration-300 text-xs font-semibold uppercase whitespace-nowrap">

                <HoverSlide>
                  {link}
                  {link === "Explore Art" && (
                    <ChevronDown size={15} />
                  )}
                </HoverSlide>

              </button>
            </li>
          ))}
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
      <div className="absolute top-full left-0 h-screen w-px bg-white/25 pointer-events-none"></div>

      <div className="absolute top-full right-0 h-screen w-px bg-white/25 pointer-events-none"></div>

    </header>
  );
}

export default Navbar;