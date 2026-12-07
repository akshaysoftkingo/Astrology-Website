import Image from "next/image";
import { Heart } from "lucide-react";

export default function ProductCard({ product, compact = false }) {
  return (
    <article className="group rounded-2xl border border-[#f0ebf0] bg-white p-3 shadow-[0_2px_10px_#39241608]">
      {!compact && (
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-full bg-[#f3ae1c] px-2.5 py-1 text-xs font-bold text-[#624400]">
            {product.badge}
          </span>
          <button
            aria-label={`Save ${product.title}`}
            className="grid h-7 w-7 place-items-center rounded-full bg-[#f7f4f5] text-[#938a87]"
          >
            <Heart size={14} />
          </button>
        </div>
      )}
      <div className="relative mb-2 aspect-[1.35] overflow-hidden rounded-xl bg-[#f5f2ef]">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 80vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />
      </div>
      {compact ? (
        <p className="mb-1 text-xs font-semibold text-[#987522]">
          {product.tag}
        </p>
      ) : (
        <p className="mb-1 text-xs text-[#71685c]">⭐ {product.rating}</p>
      )}
      <h3 className="m-0 truncate text-base font-bold leading-5 text-[#29252a]">
        {product.title}
      </h3>
      <p className="mb-2 mt-1 line-clamp-2 min-h-8 text-sm leading-5 text-[#71685c]">
        {compact ? product.description : product.subtitle}
      </p>
      <div className="flex items-center justify-between border-t border-[#f3eff2] pt-2">
        <div className="flex items-center gap-1.5">
          <b className="text-base">{product.price}</b>
          {product.old && (
            <del className="text-xs text-[#9a9189]">{product.old}</del>
          )}
        </div>
        <button className="rounded-full bg-[#f3ae1c] px-3 py-1.5 text-sm font-bold text-[#614500] transition hover:bg-[#e99e00]">
          Add to Cart
        </button>
      </div>
    </article>
  );
}
