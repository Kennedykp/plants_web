import Image from "next/image";
import { Leaf, Recycle, Truck } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "About | Verdant"
};

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="container-x grid gap-10 pb-20 pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <h1 className="text-6xl font-medium leading-[0.96] tracking-[-0.075em] md:text-8xl">
            A calmer way to buy plants.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
            Verdant began with one belief: the right plant should arrive healthy,
            look considered, and come with care that feels human.
          </p>
        </Reveal>
        <Reveal className="relative min-h-[560px] overflow-hidden rounded-[2.25rem] shadow-[var(--shadow)]">
          <Image src="/assets/care-lifestyle.png" alt="Verdant plant care studio" fill priority sizes="50vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="bg-[#07100c] py-24 text-white">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            [Leaf, "Grower relationships", "We work with nurseries that prioritize resilient roots and responsible practices."],
            [Truck, "Gentle delivery", "Packaging is engineered to protect leaves, soil, and planters in transit."],
            [Recycle, "Less waste", "Our materials are recyclable where facilities exist, and sized to reduce excess."]
          ].map(([Icon, title, body], index) => (
            <Reveal key={title as string} delay={index * 0.06}>
              <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
                <Icon size={28} weight="light" className="text-[var(--amber)]" />
                <h2 className="mt-8 text-3xl font-medium tracking-[-0.05em]">{title as string}</h2>
                <p className="mt-4 leading-7 text-white/62">{body as string}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-8 py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="relative min-h-[520px] overflow-hidden rounded-[2rem]">
          <Image src="/assets/product-trio.png" alt="Verdant plant selection" fill sizes="60vw" className="object-cover" />
        </Reveal>
        <Reveal className="self-center">
          <h2 className="text-5xl font-medium leading-[1] tracking-[-0.06em]">
            We choose fewer plants, better.
          </h2>
          <p className="mt-6 max-w-lg leading-8 text-[var(--muted)]">
            Each Verdant plant is selected for shape, health, and suitability at home.
            The catalog stays edited so every recommendation can be confident.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
