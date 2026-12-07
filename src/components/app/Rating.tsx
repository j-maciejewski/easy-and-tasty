import { Star } from "lucide-react";
import { Fragment } from "react";

interface RatingProps {
  rating: number;
}

const EmptyStar = (
  <Star className="fill-border text-border size-4 stroke-0" aria-hidden />
);

const FilledStar = (
  <Star className="fill-saffron text-saffron size-4 stroke-0" aria-hidden />
);

export const Rating = ({ rating }: RatingProps) => {
  const isRated = Number.isFinite(rating) && rating > 0;
  const scorePercent = isRated ? (rating / 5) * 100 : 0;
  const label = isRated
    ? `Rated ${rating.toFixed(1)} out of 5`
    : "Not rated yet";

  return (
    <div
      role="img"
      aria-label={label}
      title={label}
      className="relative my-auto w-fit"
    >
      <div className="flex h-full gap-px">
        {[...Array(5).keys()].map((idx) => (
          <Fragment key={idx}>{EmptyStar}</Fragment>
        ))}
      </div>
      {!!scorePercent && (
        <div
          className="absolute top-0 flex h-full gap-px overflow-hidden"
          style={{ display: "-webkit-box", width: `${scorePercent}%` }}
        >
          {[...Array(5).keys()].map((idx) => (
            <Fragment key={idx}>{FilledStar}</Fragment>
          ))}
        </div>
      )}
    </div>
  );
};
