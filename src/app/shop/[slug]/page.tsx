import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Star } from "@phosphor-icons/react/dist/ssr";
import { MagneticLink } from "@/components/button";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  return {
    title: product ? `${product.name} | Verdant` : "Plant | Verdant"
  };
}

export default async function ProductPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <div className="pt-28">
      <section className="container-x grid gap-8 pb-20 pt-8 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal className="relative min-h-[620px] overflow-hidden rounded-[2.25rem] bg-[var(--surface-2)] shadow-[var(--shadow)]">
          <Image
            src={product.image}
            alt={`${product.name} in a Verdant planter`}
            fill
            priority
            sizes="60vw"
            className="object-cover"
            style={{ objectPosition: product.imagePosition }}
          />
        </Reveal>
        <Reveal className="flex flex-col justify-center">
          <Link href="/shop" className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)]">
            <ArrowLeft size={15} /> Back to shop
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
            {product.category}
          </p>
          <h1 className="mt-5 text-6xl font-medium leading-[0.96] tracking-[-0.075em]">
            {product.name}
          </h1>
          <p className="mt-3 text-xl italic text-[var(--muted)]">{product.latin}</p>
          <div className="mt-6 flex items-center gap-2 text-sm">
            <Star size={16} weight="fill" className="text-[var(--amber)]" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-[var(--muted)]">from {product.reviews} reviews</span>
          </div>
          <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--muted)]">
            {product.description}
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              ["Light", product.light],
              ["Care", product.care],
              ["Price", `$${product.price}`]
            ].map(([label, value]) => (
              <div key={label} className="rounded-[1.25rem] bg-[var(--surface)] p-4 ring-1 ring-[var(--line)]">
                <p className="text-xs text-[var(--muted)]">{label}</p>
                <p className="mt-2 font-medium">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticLink href="/shop" variant="dark">Add to Bag</MagneticLink>
            <MagneticLink href="/contact" variant="secondary">Ask Care</MagneticLink>
          </div>
        </Reveal>
      </section>

      <section className="container-x grid gap-8 border-y border-[var(--line)] py-20 md:grid-cols-[0.75fr_1.25fr]">
        <Reveal>
          <h2 className="text-4xl font-medium tracking-[-0.06em]">What arrives</h2>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {product.details.map((detail, index) => (
            <Reveal key={detail} delay={index * 0.05}>
              <div className="h-full rounded-[1.5rem] bg-[var(--surface)] p-6 ring-1 ring-[var(--line)]">
                <Check size={20} className="text-[var(--forest-2)]" />
                <p className="mt-5 leading-7 text-[var(--muted)]">{detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x py-24">
        <h2 className="mb-8 text-4xl font-medium tracking-[-0.06em]">Pairs well with</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
