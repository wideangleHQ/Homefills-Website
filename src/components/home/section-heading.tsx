import Link from "next/link";

/** Section opener: coral eyebrow, display h2, one intro line and an optional text link (Design.md §4). */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  action,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-12">
      <div className="flex max-w-2xl flex-col gap-2.5">
        <p className="eyebrow text-coral-text">{eyebrow}</p>
        <h2 id={id} className="max-w-[24ch] text-h2">
          {title}
        </h2>
        <p className="max-w-[60ch] text-lead text-ink">{description}</p>
      </div>
      {action && (
        <Link
          href={action.href}
          className="inline-flex min-h-11 shrink-0 items-center self-start font-bold text-ink underline decoration-coral decoration-2 underline-offset-[6px] hover:decoration-[3px] md:self-auto"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
