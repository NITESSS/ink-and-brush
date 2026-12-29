import { useState } from "react";
import { Heart } from "lucide-react";

function ArtworkCard({ artwork }) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <article className="group">

      {/* Painting Image */}
      <div className="rounded-md relative aspect-[4/5] lg:aspect-auto lg:h-[40vh] overflow-hidden bg-[#E8E3DA]">

        <img
          src={artwork.image}
          alt={artwork.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
        />

        {/* Wishlist Button */}
        <button
          type="button"
          aria-label="Toggle wishlist"
          aria-pressed={isLiked}
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-110"
        >
          <Heart
            size={19}
            strokeWidth={1.5}
            className={
              isLiked
                ? "fill-red-500 text-red-500"
                : "text-[#171D1B]"
            }
          />
        </button>

      </div>

      {/* Painting Details */}
      <div className="mt-3">

        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-2xl text-[#171D1B]">
            {artwork.title}
          </h3>

          <span className="text-sm font-semibold text-[#171D1B] whitespace-nowrap">
            ₹{artwork.price.toLocaleString("en-IN")}
          </span>
        </div>

        <p className="mt-1 text-sm text-[#101510]">
          {artwork.artist}
        </p>

        <p className="mt-3 text-xs uppercase tracking-widest text-[#101510]">
          {artwork.medium}
        </p>

      </div>

    </article>
  );
}

export default ArtworkCard;