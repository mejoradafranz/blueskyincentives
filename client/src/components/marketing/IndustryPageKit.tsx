import { useState } from "react";
import type { ReactNode } from "react";
import { CheckIcon } from "./CheckIcon";
import { ArrowRightIcon } from "./ArrowRightIcon";
import "./IndustryPageKit.css";

export function StatsGrid({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <div className="industry-stats__panel">
      <div className="industry-stats__grid">
        {stats.map((s) => (
          <div key={s.label} className="industry-stats__item">
            <div className="industry-stats__value">{s.value}</div>
            <div className="industry-stats__label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClosingNote({ children }: { children: ReactNode }) {
  return <p className="industry-closing-note">{children}</p>;
}

export function GuaranteeNote({ children }: { children: ReactNode }) {
  return <p className="industry-guarantee-note">{children}</p>;
}

export function DisclaimerNote({ children }: { children: ReactNode }) {
  return <p className="industry-disclaimer-note">{children}</p>;
}

export function CardGroup({
  cards,
}: {
  cards: { eyebrow: string; title: string; items: string[] }[];
}) {
  return (
    <div className="card-group">
      {cards.map((card) => (
        <div key={card.title} className="card-group__item">
          <div className="card-group__eyebrow">{card.eyebrow}</div>
          <h3 className="card-group__title">{card.title}</h3>
          <ul className="card-group__list">
            {card.items.map((item) => (
              <li key={item}>
                <span className="card-group__check" aria-hidden="true">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function VideoPlaceholder({ caption = "Video coming soon" }: { caption?: string }) {
  return (
    <div className="industry-video">
      <div className="industry-video__play" aria-hidden="true" />
      <span className="industry-video__caption">{caption}</span>
    </div>
  );
}

export function ImagePlaceholder({
  landscape,
  caption = "Image coming soon",
}: {
  landscape?: boolean;
  caption?: string;
}) {
  return (
    <div className={`industry-image-placeholder ${landscape ? "industry-image-placeholder--landscape" : ""}`}>
      <span>{caption}</span>
    </div>
  );
}

export function MediaFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="industry-media">
      <img src={src} alt={alt} className="industry-media__image" />
    </div>
  );
}

export function GalleryPlaceholder({ count, caption = "Image coming soon" }: { count: number; caption?: string }) {
  return (
    <div className="industry-gallery">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="industry-gallery__item">
          {caption}
        </div>
      ))}
    </div>
  );
}

export function Gallery({ items }: { items: { src: string; alt: string }[] }) {
  return (
    <div className="industry-gallery">
      {items.map((item) => (
        <div key={item.src} className="industry-gallery__item industry-gallery__item--photo">
          <img src={item.src} alt={item.alt} className="industry-gallery__image" />
        </div>
      ))}
    </div>
  );
}

export function StackedPoints({ items }: { items: { title: string; description: string }[] }) {
  return (
    <div className="stacked-points">
      {items.map((item, i) => (
        <div
          key={item.title}
          className={`stacked-points__item ${i === items.length - 1 ? "stacked-points__item--highlight" : ""}`}
        >
          <h3 className="stacked-points__title">{item.title}</h3>
          <p className="stacked-points__description">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

interface ComparisonSide {
  badge: string;
  value: string;
  bonus?: string;
  points?: string[];
  description?: string;
  closing: string;
}

export function PriceComparison({ before, after }: { before: ComparisonSide; after: ComparisonSide }) {
  return (
    <div className="industry-comparison">
      <div className="industry-comparison__card">
        <div className="industry-comparison__badge">{before.badge}</div>
        <div className="industry-comparison__value">{before.value}</div>
        {before.points && (
          <ul className="industry-comparison__list">
            {before.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <p className="industry-comparison__closing">{before.closing}</p>
      </div>

      <div className="industry-comparison__arrow" aria-hidden="true">
        <ArrowRightIcon />
      </div>

      <div className="industry-comparison__card industry-comparison__card--accent">
        <div className="industry-comparison__badge industry-comparison__badge--accent">{after.badge}</div>
        <div className="industry-comparison__value">{after.value}</div>
        {after.bonus && <div className="industry-comparison__bonus">+ {after.bonus}</div>}
        {after.description && <p className="industry-comparison__description">{after.description}</p>}
        {after.points && (
          <ul className="industry-comparison__list">
            {after.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <p className="industry-comparison__closing industry-comparison__closing--accent">{after.closing}</p>
      </div>
    </div>
  );
}

interface ChecklistColumn {
  heading: string;
  items: (string | { label: string; description: string })[];
  note?: string;
}

export function ChecklistTwoColumn({ columns }: { columns: [ChecklistColumn, ChecklistColumn] }) {
  return (
    <div className="industry-tools__grid">
      {columns.map((col) => (
        <div key={col.heading} className="industry-tools__column">
          <h3 className="industry-tools__heading">{col.heading}</h3>
          <ul className="industry-tools__list">
            {col.items.map((item) => {
              const key = typeof item === "string" ? item : item.label;
              return (
                <li key={key} className="industry-tools__list-item">
                  <span className="industry-tools__check">
                    <CheckIcon />
                  </span>
                  {typeof item === "string" ? (
                    item
                  ) : (
                    <span>
                      <strong>{item.label}</strong> — {item.description}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {col.note && <p className="industry-tools__note">{col.note}</p>}
        </div>
      ))}
    </div>
  );
}

export function FaqAccordion({ faqs }: { faqs: { question: string; answer: string | null }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="industry-faq__list">
      {faqs.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={faq.question} className="industry-faq__item">
            <button
              className="industry-faq__question"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              <span>{faq.question}</span>
              <span
                className={`industry-faq__chevron ${isOpen ? "industry-faq__chevron--open" : ""}`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="industry-faq__answer">
                <p>{faq.answer ?? "Answer coming soon."}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
