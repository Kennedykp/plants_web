import Image from "next/image";
import { ChatCircle, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Contact | Verdant"
};

export default function ContactPage() {
  return (
    <div className="pt-28">
      <section className="container-x grid gap-10 pb-24 pt-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <h1 className="text-6xl font-medium leading-[0.96] tracking-[-0.075em] md:text-8xl">
            Let us help your room grow.
          </h1>
          <div className="mt-10 grid gap-5 text-[var(--muted)]">
            {[
              [EnvelopeSimple, "care@verdant.example"],
              [ChatCircle, "Plant advice within one business day"],
              [MapPin, "Studio visits by appointment"]
            ].map(([Icon, text]) => (
              <div key={text as string} className="flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full bg-[var(--surface)] ring-1 ring-[var(--line)]">
                  <Icon size={18} weight="light" />
                </span>
                <span>{text as string}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <form className="rounded-[2rem] bg-[var(--surface)] p-5 shadow-[var(--shadow)] ring-1 ring-[var(--line)] md:p-8">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Name" name="name" />
              <Field label="Email" name="email" type="email" />
            </div>
            <div className="mt-5">
              <Field label="What are you looking for?" name="subject" />
            </div>
            <div className="mt-5">
              <label className="grid gap-2 text-sm font-medium" htmlFor="message">
                Message
                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  className="resize-none rounded-[1.25rem] border border-[var(--line)] bg-[var(--background)] px-4 py-3 text-base font-normal text-[var(--foreground)]"
                />
              </label>
            </div>
            <button className="mt-6 min-h-14 rounded-full bg-[var(--forest)] px-8 text-sm font-medium text-[var(--background)] active:scale-[0.98]">
              Send message
            </button>
          </form>
        </Reveal>
      </section>

      <section className="relative min-h-[480px] overflow-hidden">
        <Image src="/assets/hero-monstera.png" alt="Verdant studio plant" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#07100c]/36" />
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text"
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium" htmlFor={name}>
      {label}
      <input
        id={name}
        name={name}
        type={type}
        className="h-13 rounded-full border border-[var(--line)] bg-[var(--background)] px-4 text-base font-normal text-[var(--foreground)]"
      />
    </label>
  );
}
