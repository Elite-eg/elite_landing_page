import { useTranslations } from "next-intl";
import { RatingStars } from "./RatingStars";
import { formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface RatingSummaryProps {
  rating: number;
  reviewCount: number;
}

export function RatingSummary({ rating, reviewCount }: RatingSummaryProps) {
  const t = useTranslations("addons");
  const locale = useAppLocale();
  const average = formatNumber(rating, locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const count = formatNumber(reviewCount, locale);

  return (
    <div className="flex shrink-0 flex-col items-center gap-1.5 rounded-2xl bg-surface-alt px-6 py-5 text-center sm:min-w-36">
      <p className="sr-only">{t("rating.label", { rating: average, count: reviewCount, formatted: count })}</p>
      <p aria-hidden="true" className="text-h2 text-body">
        {average}
      </p>
      <RatingStars rating={rating} />
      <p aria-hidden="true" className="text-caption text-content">
        {t("details.reviews.count", { count: reviewCount, formatted: count })}
      </p>
    </div>
  );
}
