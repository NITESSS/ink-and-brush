function HoverSlide({ children }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="flex items-center justify-center gap-2 transition-transform duration-300 ease-in-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">
        {children}
      </span>

      <span
        aria-hidden="true"
        className="absolute top-full left-0 flex h-full w-full items-center justify-center gap-2 transition-transform duration-300 ease-in-out group-hover:-translate-y-full group-focus-visible:-translate-y-full"
      >
        {children}
      </span>
    </span>
  );
}

export default HoverSlide;