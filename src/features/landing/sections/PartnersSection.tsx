import { PARTNER_LOGOS } from '@/data/mock/demo';

export function PartnersSection() {
  const doubled = [...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section className="border-y border-subtle bg-surface py-10">
      <p className="mb-8 text-center text-xs font-medium uppercase tracking-widest text-muted">
        Ils utilisent Diambar Agro
      </p>
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee gap-16 px-8">
          {doubled.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-lg font-semibold text-muted opacity-40 transition-opacity hover:opacity-70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
