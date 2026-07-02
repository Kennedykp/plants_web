"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, Star } from "@phosphor-icons/react";
import { useState } from "react";
import type { Product } from "@/lib/products";

export function ProductCard({
  product,
  feature = false
}: {
  product: Product;
  feature?: boolean;
}) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);

  return (
    <article
      className={`group relative overflow-hidden rounded-[2rem] bg-[var(--surface)] shadow-[var(--shadow)] ring-1 ring-[var(--line)] ${
        feature ? "grid md:grid-cols-[1.1fr_0.9fr]" : ""
      }`}
    >
      <Link
        href={`/shop/${product.slug}`}
        className={`relative block overflow-hidden bg-[var(--surface-2)] ${
          feature ? "min-h-[420px]" : "aspect-[4/5]"
        }`}
      >
        <Image
          src={product.image}
          alt={`${product.name} plant`}
          fill
          sizes={feature ? "(min-width: 768px) 44vw, 100vw" : "(min-width: 1024px) 23vw, 50vw"}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.045]"
          style={{ objectPosition: product.imagePosition }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/48 to-transparent opacity-70" />
        <div className="absolute left-4 top-4 rounded-full bg-white/86 px-3 py-1.5 text-xs font-medium text-[#101511] shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
          {product.care}
        </div>
      </Link>

      <div className="flex flex-col gap-5 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={`/shop/${product.slug}`} className="text-xl font-medium tracking-[-0.04em] hover:text-[var(--forest-2)]">
              {product.name}
            </Link>
            <p className="mt-1 text-sm italic text-[var(--muted)]">{product.latin}</p>
          </div>
          <button
            type="button"
            onClick={() => setLiked((value) => !value)}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--background)] active:scale-[0.94]"
            aria-label={liked ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            <Heart size={18} weight={liked ? "fill" : "light"} className={liked ? "text-[var(--amber)]" : ""} />
          </button>
        </div>

        <p className={feature ? "max-w-md text-sm leading-7 text-[var(--muted)]" : "hidden"}>
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-1 text-sm">
              <Star size={14} weight="fill" className="text-[var(--amber)]" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[var(--muted)]">({product.reviews})</span>
            </div>
            <p className="mt-1 text-sm text-[var(--muted)]">From ${product.price}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setAdded(true);
              window.setTimeout(() => setAdded(false), 1400);
            }}
            className="group/btn inline-flex items-center gap-2 rounded-full bg-[var(--forest)] px-4 py-2 text-sm font-medium text-[var(--background)] active:scale-[0.96]"
          >
            <span>{added ? "Added" : "Quick Add"}</span>
            <span className="grid size-7 place-items-center rounded-full bg-white/12 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/btn:rotate-90">
              <Plus size={14} weight="bold" />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
