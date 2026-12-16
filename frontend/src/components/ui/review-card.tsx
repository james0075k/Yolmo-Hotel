import { RatingStars } from "./rating-stars";

export interface ReviewCardProps {
  quote: string;
  author: string;
  country?: string;
  rating: number;
  ratingLabel: string;
  /** e.g. "Google review · March 2026" (already translated) */
  meta?: string;
}

/** Guest review as an editorial pull quote. Quotes are real reviews only, never invented (content voice rule). */
export function ReviewCard({ quote, author, country, rating, ratingLabel, meta }: ReviewCardProps) {
  return (
    <figure className="border-line flex h-full flex-col gap-6 border-t pt-8">
      <RatingStars value={rating} label={ratingLabel} />
      <blockquote className="font-display text-fg text-h4 flex-1 leading-snug font-light">
        <p>“{quote}”</p>
      </blockquote>
      <figcaption className="eyebrow text-muted">
        {author}
        {country && <span>, {country}</span>}
        {meta && <span className="text-subtle mt-1 block tracking-normal normal-case">{meta}</span>}
      </figcaption>
    </figure>
  );
}
