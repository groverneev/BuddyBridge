import BridgeMark from "@/components/BridgeMark";

export default function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow?: string;
  title: string;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 md:px-8 md:pt-24 md:pb-16">
        <div className="rise-in max-w-3xl">
          {eyebrow && (
            <p className="mb-4 flex items-center gap-2 text-base text-ink-3">
              <BridgeMark className="size-5 text-accent" />
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-[44px] leading-[1.05] tracking-[-0.02em] text-ink md:text-[64px]">
            {title}
          </h1>
          {lede && (
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2">
              {lede}
            </p>
          )}
          {children}
        </div>
      </div>
    </header>
  );
}
