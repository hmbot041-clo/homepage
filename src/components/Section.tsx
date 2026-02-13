import { PropsWithChildren } from "react";

type SectionProps = PropsWithChildren<{
  id?: string;
  title: string;
  description?: string;
}>;

export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} className="section-gap scroll-mt-24">
      <div className="container-page">
        <div className="mb-8 max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-base leading-relaxed text-gray-600">{description}</p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}
