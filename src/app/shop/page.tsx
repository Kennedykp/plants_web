import Image from "next/image";
import { SlidersHorizontal } from "@phosphor-icons/react/dist/ssr";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { categories, products } from "@/lib/products";

export const metadata = {
  title: "Shop Plants | Verdant"
};

export default function ShopPage() {
  return (
    <div className="pt-28">
      <section className="container-x grid gap-8 pb-16 pt-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <Reveal>
          <h1 className="max-w-3xl text-6xl font-medium leading-[0.96] tracking-[-0.075em] md:text-8xl">
            Plants chosen for modern rooms.
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="max-w-xl text-lg leading-8 text-[var(--muted)]">
            Browse sculptural statement plants, forgiving first plants, and care essentials selected for lasting health.
          </p>
        </Reveal>
      </section>

      <section className="container-x pb-24">
        <div className="mb-8 flex flex-col gap-4 border-y border-[var(--line)] py-5 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.slice(0, 5).map((category, index) => (
              <button
                key={category}
                className={`shrink-0 rounded-full px-4 py-2 text-sm ${
                  index === 0
                    ? "bg-[var(--forest)] text-[var(--background)]"
                    : "border border-[var(--line)] text-[var(--muted)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm">
            <SlidersHorizontal size={16} weight="light" /> Filters
          </button>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.04}>
              <ProductCard product={product} feature={index === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#07100c] py-24 text-white">
        <div className="container-x grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <Reveal className="relative min-h-[440px] overflow-hidden rounded-[2rem]">
            <Image src="/assets/care-lifestyle.png" alt="Plant care service" fill sizes="60vw" className="object-cover" />
          </Reveal>
          <Reveal>
            <h2 className="text-5xl font-medium leading-[1] tracking-[-0.06em]">
              Not sure what belongs in your light?
            </h2>
            <p className="mt-5 max-w-md leading-8 text-white/68">
              Send us a window photo and we will recommend three plants that fit your room, habits, and pets.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
