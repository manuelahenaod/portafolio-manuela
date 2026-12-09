import { Fragment } from "react";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export default function About({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="sobre-mi"
      className="border-y border-border bg-surface py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="mb-2.5 text-sm font-semibold tracking-[0.14em] uppercase grad-text">
          {dict.about.eyebrow}
        </p>
        <h2 className="mb-10 text-3xl font-bold tracking-tight">
          {dict.about.title}
        </h2>

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            {dict.about.paragraphs.map((paragraph, pi) => (
              <p
                key={pi}
                className={
                  pi < dict.about.paragraphs.length - 1
                    ? "mb-4 text-muted"
                    : "text-muted"
                }
              >
                {paragraph.map((segment, si) =>
                  segment.bold ? (
                    <strong key={si} className="font-semibold text-foreground">
                      {segment.text}
                    </strong>
                  ) : (
                    <Fragment key={si}>{segment.text}</Fragment>
                  ),
                )}
              </p>
            ))}
          </div>

          <div>
            {dict.about.stack.map((item) => (
              <div key={item.group} className="mb-5">
                <h4 className="mb-2.5 text-xs font-semibold tracking-[0.1em] text-muted uppercase">
                  {item.group}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.techs.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-chip px-2.5 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
