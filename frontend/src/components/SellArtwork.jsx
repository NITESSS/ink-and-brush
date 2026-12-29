import { ArrowDown, ArrowRight } from "lucide-react";
import studio from "../assets/sell-steps.png";

const steps = [
  {
    title: "Create your artist profile",
    description: "Introduce yourself with a portrait and a few words about what inspires your work.",
    position: "left top",
  },
  {
    title: "Upload your artwork",
    description: "Add clear photos, the dimensions and the medium. Tell collectors the story behind the piece.",
    position: "right top",
  },
  {
    title: "Set your price",
    description: "Consider your time, materials and framing costs, then choose a price for your original work.",
    position: "left bottom",
  },
  {
    title: "Sell & earn",
    description: "When a collector places an order, pack the artwork carefully and prepare it for delivery.",
    position: "right bottom",
  },
];

export default function SellArtwork() {
  return (
    <section id="sell-artwork" aria-labelledby="sell-title"
      className="scroll-mt-16 bg-[#171C1C] px-[6%] py-16 text-[#E8DFD2] lg:py-24">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:gap-[7vw]">
        <div className="self-start lg:sticky lg:top-[28vh]">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#BDCAA9]">
            For artists
          </p>
          <h2 id="sell-title" className="text-[clamp(2rem,4.2vw,5rem)] uppercase leading-[1.06] tracking-tight"
            style={{ fontFamily: "Manrope, sans-serif" }}>
            Sell your art.
            <span className="mt-1 block italic text-[#D4C6B9]"
              style={{ fontFamily: "'Bodoni Moda', Georgia, serif" }}>
              Share your story.
            </span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-[#D4C6B9]">
            Take your work from the studio to a collector’s home.
            Here’s how to list your first piece on Ink &amp; Brush.
          </p>
          <a href="#sell-steps"
            className="group mt-8 inline-flex items-center gap-6 rounded-sm bg-[#A5B593] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#171C1C] transition-colors hover:bg-[#BBC9AC]">
            See the steps
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>

        <ol id="sell-steps" className="scroll-mt-24 space-y-8 lg:pb-[12vh]">
          {steps.map((step, index) => (
            <li key={step.title}
              className="sell-card overflow-hidden rounded-xl border border-white/15 bg-[#242C29] shadow-xl lg:motion-safe:sticky lg:mx-auto lg:max-w-[70vh] lg:[@media(max-height:639px)]:static"
              style={{ top: 'calc(6rem + ' + index * 14 + 'px)' }}>
              <div className="relative aspect-[3/2] overflow-hidden">
                {/* Each card shows one quarter of the same 2 by 2 image. */}
                <div aria-hidden="true" className="absolute inset-0 bg-no-repeat"
                  style={{
                    backgroundImage: 'url("' + studio + '")',
                    backgroundSize: "200% 200%",
                    backgroundPosition: step.position,
                  }}
                />
              </div>
              <div className="flex items-start gap-5 p-5 md:p-7">
                <span className="font-serif text-3xl italic text-[#BDCAA9]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl">{step.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-[#D4C6B9]">
                    {step.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
