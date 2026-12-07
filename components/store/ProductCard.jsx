"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Heart } from "lucide-react";

import { getProductHref } from "@/data/store/products";
import { addItemToCart } from "@/data/store/cart";

export default function ProductCard({ product, compact = false }) {
  const href = product.href || getProductHref(product.title);
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);

  return (
    <article className="group flex flex-col rounded-2xl border border-[#f0ebf0] bg-white p-3 shadow-[0_2px_10px_#39241608] transition hover:shadow-[0_6px_18px_#39241612]">
      {!compact && (
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-full bg-[#f3ae1c] px-2.5 py-1 text-xs font-bold text-[#624400]">
            {product.badge}
          </span>
          <button
            type="button"
            onClick={() => setSaved((prev) => !prev)}
            aria-label={`Save ${product.title}`}
            className="grid h-7 w-7 place-items-center rounded-full bg-[#f7f4f5] text-[#938a87] transition hover:text-red-500"
          >
            <Heart
              size={14}
              fill={saved ? "#ef4444" : "none"}
              className={saved ? "text-red-500" : ""}
            />
          </button>
        </div>
      )}
      <Link
        href={href}
        className="relative mb-2 block aspect-[1.35] overflow-hidden rounded-xl bg-[#f5f2ef]"
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 80vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-[1.04]"
        />
      </Link>
      {compact ? (
        <p className="mb-1 text-xs font-semibold text-[#987522]">
          {product.tag}
        </p>
      ) : (
        <p className="mb-1 text-xs text-[#71685c]">⭐ {product.rating}</p>
      )}
      <Link href={href} className="text-inherit no-underline">
        <h3 className="m-0 truncate text-base font-bold leading-5 text-[#29252a] transition-colors group-hover:text-[#90650a]">
          {product.title}
        </h3>
      </Link>
      <p className="mb-2 mt-1 line-clamp-2 min-h-8 text-sm leading-5 text-[#71685c]">
        {compact ? product.description : product.subtitle}
      </p>
      <div className="mt-auto flex items-center justify-between border-t border-[#f3eff2] pt-2">
        <div className="flex items-center gap-1.5">
          <b className="text-base">{product.price}</b>
          {product.old && (
            <del className="text-xs text-[#9a9189]">{product.old}</del>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            addItemToCart({
              title: product.title,
              href,
              eyebrow: product.badge || product.tag || "VEDIC ESSENTIALS",
              image: product.image,
              badgeText: product.badge || "Lab Verified",
              price: product.price,
              oldPrice: product.old || product.price,
              quantity: 1,
            });
            setAdded(true);
            setTimeout(() => setAdded(false), 1600);
          }}
          className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
            added
              ? "bg-[#ecfdf5] text-[#067647]"
              : "bg-[#f3ae1c] text-[#614500] hover:bg-[#e99e00]"
          }`}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
