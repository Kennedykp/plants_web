import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChatCircleText,
  Leaf,
  Package,
  ShieldCheck,
  Sparkle
} from "@phosphor-icons/react/dist/ssr";
import { MagneticLink } from "@/components/button";
import { HeroVideo } from "@/components/hero-video";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { categories, collections, products } from "@/lib/products";

const testimonials = [
  {
    quote: "The quality is unmatched. Every plant arrived thriving and beautiful.",
    name: "Jamie T.",
    place: "Brooklyn, NY"
  },
  {
    quote: "Verdant made a difficult corner feel intentional. The care card was actually useful.",
    name: "Mara L.",
    place: "Portland, OR"
  },
  {
    quote: "Quietly luxurious, from the packaging to the plant itself.",
    name: "Dev R.",
    place: "Austin, TX"
  }
];

const tips = [
  ["Watering", "How often should you water?"],
  ["Light", "Finding the right window"],
  ["Care", "Repotting without stress"]
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-[var(--background)]">
      <section className="relative min-h-[100dvh] overflow-hidden bg-[#07100c] text-white">
        <Image
          src="/assets/hero-monstera.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center center" }}
        />
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07100c]/88 via-[#07100c]/48 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07100c] to-transparent" />
        <div className="container-x relative flex min-h-[100dvh] items-center pt-24">
          <Reveal className="max-w-3xl">
            <h1 className="text-balance text-6xl font-medium leading-[0.95] tracking-[-0.075em] md:text-8xl">
              Bring Nature Home
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/72">
              Thoughtfully chosen plants, sustainably sourced and delivered with care.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticLink href="/shop">Shop Plants</MagneticLink>
              <MagneticLink href="/about" variant="secondary">
                Explore Care
              </MagneticLink>
            </div>
          </Reveal>
        </div>
        <div className="absolute bottom-8 right-4 hidden w-[320px] rounded-[1.5rem] border border-white/14 bg-[#101511]/70 p-3 shadow-[0_24px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:block">
          <div className="flex gap-3">
            <div className="relative size-20 overflow-hidden rounded-[1rem] bg-white/10">
              <Image src="/assets/hero-monstera.png" alt="" fill sizes="80px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium">Monstera Deliciosa</p>
              <p className="mt-1 text-sm text-white/58">From $79</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/12">
                <div className="h-full w-4/5 rounded-full bg-[var(--amber)]" />
              </div>
            </div>
            <Link href="/shop/monstera-deliciosa" className="grid size-9 place-items-center rounded-full bg-white text-[#101511]" aria-label="View Monstera">
              <ArrowRight size={15} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-8 py-28 md:grid-cols-[0.7fr_1.5fr]">
        <Reveal>
          <h2 className="max-w-sm text-5xl font-medium leading-[1] tracking-[-0.06em]">
            Featured Collections
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[var(--muted)]">
            Curations inspired by nature and designed for the rooms you already love.
          </p>
          <Link href="/shop" className="mt-10 inline-flex items-center gap-3 text-sm font-medium">
            Explore all collections <ArrowRight size={15} />
          </Link>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {collections.map((collection, index) => (
            <Reveal key={collection.title} delay={index * 0.06}>
              <Link
                href="/shop"
                className={`group relative block overflow-hidden rounded-[1.75rem] bg-[var(--surface-2)] shadow-[var(--shadow)] ${
                  index === 0 ? "md:mt-14" : index === 2 ? "md:-mt-8" : ""
                }`}
              >
                <div className="relative aspect-[4/5]">
                  <Image src={collection.image} alt={collection.title} fill sizes="30vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-transparent to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-2xl font-medium tracking-[-0.05em]">{collection.title}</h3>
                  <p className="mt-2 text-sm text-white/72">{collection.description}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x py-8 pb-28">
        <div className="mb-8 flex items-end justify-between gap-6">
          <h2 className="text-5xl font-medium tracking-[-0.06em]">Best Sellers</h2>
          <Link href="/shop" className="hidden items-center gap-2 text-sm font-medium md:flex">
            View all plants <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr]">
          <Reveal className="lg:col-span-1">
            <ProductCard product={products[0]} feature />
          </Reveal>
          {products.slice(1, 5).map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#07100c] py-24 text-white">
        <div className="container-x grid gap-5 md:grid-cols-[0.8fr_1.1fr_1fr]">
          <Reveal className="rounded-[2rem] p-8 md:p-10">
            <h2 className="text-4xl font-medium tracking-[-0.06em]">Shop by Category</h2>
            <div className="mt-10 grid gap-4 text-white/72">
              {categories.map((category) => (
                <Link key={category} href="/shop" className="group flex items-center justify-between border-b border-white/10 pb-3 hover:text-white">
                  {category}
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </Reveal>
          <Reveal className="relative min-h-[420px] overflow-hidden rounded-[2rem]">
            <Image src="/assets/product-trio.png" alt="Premium houseplant collection" fill sizes="40vw" className="object-cover" />
          </Reveal>
          <Reveal className="grid content-center rounded-[2rem] bg-white p-8 text-[#101511] md:p-10">
            <h2 className="text-4xl font-medium leading-[1] tracking-[-0.06em]">Rooted in better care</h2>
            <div className="mt-8 grid gap-6">
              {[
                [ShieldCheck, "Sustainably sourced", "We partner with responsible growers."],
                [Package, "Delivered with care", "Plants arrive healthy and protected."],
                [ChatCircleText, "Expert support", "Real people, real plant knowledge."]
              ].map(([Icon, title, body]) => (
                <div key={title as string} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#eef1e8]">
                    <Icon size={18} weight="light" />
                  </span>
                  <div>
                    <h3 className="font-medium">{title as string}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#637063]">{body as string}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x grid gap-8 py-28 lg:grid-cols-[0.8fr_1.4fr]">
        <Reveal>
          <h2 className="text-5xl font-medium tracking-[-0.06em]">What Plant Parents Say</h2>
          <div className="mt-10 grid gap-5">
            {testimonials.map((item) => (
              <figure key={item.name} className="border-b border-[var(--line)] pb-5">
                <blockquote className="max-w-md text-lg leading-8">"{item.quote}"</blockquote>
                <figcaption className="mt-4 text-sm text-[var(--muted)]">
                  {item.name} · {item.place}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
        <Reveal className="relative min-h-[520px] overflow-hidden rounded-[2rem] bg-[var(--surface-2)] shadow-[var(--shadow)]">
          <Image src="/assets/care-lifestyle.png" alt="Customer caring for Verdant plants" fill sizes="60vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="container-x py-12 pb-28">
        <div className="grid gap-6 lg:grid-cols-[0.55fr_1.45fr]">
          <Reveal>
            <h2 className="text-4xl font-medium tracking-[-0.06em]">Plant Care Tips</h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--muted)]">
              Simple guidance to help your plants thrive through every season.
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
              Explore all tips <ArrowRight size={15} />
            </Link>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {tips.map(([label, title], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <Link href="/about" className="group relative block overflow-hidden rounded-[1.75rem]">
                  <div className="relative aspect-[1.35]">
                    <Image src={index === 1 ? "/assets/hero-monstera.png" : "/assets/care-lifestyle.png"} alt={title} fill sizes="30vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/68 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="rounded-full bg-white/14 px-3 py-1 text-xs">{label}</span>
                    <h3 className="mt-4 text-xl font-medium tracking-[-0.04em]">{title}</h3>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--line)] py-10">
        <div className="container-x grid gap-5 md:grid-cols-[0.55fr_1.45fr]">
          <Reveal>
            <h2 className="max-w-xs text-3xl font-medium leading-[1.05] tracking-[-0.05em]">
              From our greenhouse to yours
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Daily greens, design inspiration, and quiet plant life.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {["/assets/care-lifestyle.png", "/assets/hero-monstera.png", "/assets/product-trio.png", "/assets/brand-board.png", "/assets/hero-monstera.png"].map((src, index) => (
              <Reveal key={`${src}-${index}`} delay={index * 0.035}>
                <div className={`relative overflow-hidden rounded-[1.25rem] ${index === 0 ? "aspect-[1.1]" : "aspect-square"}`}>
                  <Image src={src} alt="Verdant gallery moment" fill sizes="20vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#07100c] py-16 text-white">
        <div className="container-x relative overflow-hidden rounded-[2rem] p-8 shadow-[0_28px_90px_rgba(0,0,0,0.35)] md:p-12">
          <Image src="/assets/hero-monstera.png" alt="" fill sizes="100vw" className="object-cover opacity-38" />
          <div className="absolute inset-0 bg-[#07100c]/72" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_0.9fr] md:items-center">
            <div>
              <Sparkle size={28} weight="light" className="text-[var(--amber)]" />
              <h2 className="mt-5 text-4xl font-medium tracking-[-0.06em] md:text-6xl">
                Join the greenhouse list
              </h2>
              <p className="mt-4 max-w-xl text-white/68">
                Plant drops, care notes, and seasonal room ideas in a quiet monthly letter.
              </p>
            </div>
            <form className="flex flex-col gap-3 sm:flex-row" aria-label="Newsletter signup">
              <label className="sr-only" htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                required
                placeholder="Email address"
                className="min-h-14 flex-1 rounded-full border border-white/14 bg-white/10 px-5 text-sm text-white placeholder:text-white/48"
              />
              <button className="min-h-14 rounded-full bg-[var(--amber)] px-7 text-sm font-medium text-[#101511] active:scale-[0.98]">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
