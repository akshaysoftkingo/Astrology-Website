import Link from "next/link";
import { ArrowRight } from "lucide-react";

import ProductCard from "@/components/store/ProductCard";

export default function ProductSection({
  eyebrow,
  title,
  description,
  items,
  compact = false,
}) {
  return (
    <section className="mb-11">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[.1em] text-[#a17920]">
            {eyebrow}
          </p>
          <h2 className="m-0 text-[28px] font-bold leading-tight tracking-[-.04em]">
            {title}
          </h2>
          {description && (
            <p className="mb-0 mt-1 text-sm text-[#71685c]">{description}</p>
          )}
        </div>
        <Link
          href="#products"
          className="hidden shrink-0 items-center gap-1 text-xs font-bold text-[#987522] no-underline sm:flex"
        >
          Explore All <ArrowRight size={13} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {items.map((item) => (
          <ProductCard key={item.title} product={item} compact={compact} />
        ))}
      </div>
    </section>
  );
}
