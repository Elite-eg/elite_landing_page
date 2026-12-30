import { useTranslations } from "next-intl";
import { MainWithAside } from "@/app/components/shared/MainWithAside";

const BLOCK_CLASSES = "border border-edge bg-surface shadow-card motion-safe:animate-pulse";

/** Holds the document's and the side cards' place while the invoice loads. */
export function InvoiceSkeleton() {
  const t = useTranslations("profile.invoice");

  return (
    <div role="status">
      <span className="sr-only">{t("loading")}</span>
      <MainWithAside
        aside={
          <div aria-hidden className="flex flex-col gap-6">
            <div className={`h-52 rounded-2xl ${BLOCK_CLASSES}`} />
            <div className={`h-40 rounded-2xl ${BLOCK_CLASSES}`} />
          </div>
        }
      >
        <div aria-hidden className={`h-[36rem] rounded-3xl ${BLOCK_CLASSES}`} />
      </MainWithAside>
    </div>
  );
}
