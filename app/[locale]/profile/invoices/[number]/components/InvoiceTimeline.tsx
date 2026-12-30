import { useTranslations } from "next-intl";
import type { IconType } from "react-icons";
import { FiAlertTriangle, FiBell, FiCheck, FiClock, FiFileText, FiRotateCcw, FiUpload } from "react-icons/fi";
import { DateTimeText } from "@/app/components/shared/account/DateTimeText";
import { formatDateTime } from "@/lib/format";
import type { Invoice, InvoiceEventType } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { InvoiceTimelineList } from "./InvoiceTimelineList";
import { InvoiceTimelineStep, type TimelineTone } from "./InvoiceTimelineStep";

const EVENT_STYLES: Record<InvoiceEventType, { icon: IconType; tone: TimelineTone }> = {
  issued: { icon: FiFileText, tone: "primary" },
  reminderSent: { icon: FiBell, tone: "warning" },
  receiptSent: { icon: FiUpload, tone: "primary" },
  paid: { icon: FiCheck, tone: "success" },
  overdue: { icon: FiAlertTriangle, tone: "danger" },
  refunded: { icon: FiRotateCcw, tone: "neutral" },
};

export interface InvoiceTimelineProps {
  invoice: Pick<Invoice, "status" | "history" | "dueAt">;
}

/** Every status change with its date and time, oldest first, then what the invoice waits for (pending, in review). */
export function InvoiceTimeline({ invoice: { status, history, dueAt } }: InvoiceTimelineProps) {
  const t = useTranslations("profile.invoice.history");
  const locale = useAppLocale();
  const upcoming =
    status === "pending" ? t("upcoming.pending", { date: formatDateTime(dueAt, locale, "date") }) : status === "review" ? t("upcoming.review") : null;
  const currentIndex = history.length - 1;

  return (
    <InvoiceTimelineList>
      {history.map((event, index) => {
        const { icon: Icon, tone } = EVENT_STYLES[event.type];
        return (
          <InvoiceTimelineStep
            key={`${event.type}-${event.at}`}
            index={index}
            isLast={index === currentIndex && !upcoming}
            tone={tone}
            icon={<Icon className="size-4" />}
          >
            <span className={cn("text-caption text-body", index === currentIndex ? "font-semibold" : "font-medium")}>
              {t(`events.${event.type}`)}
            </span>
            <DateTimeText value={event.at} className="text-xs text-content" />
          </InvoiceTimelineStep>
        );
      })}
      {upcoming && (
        <InvoiceTimelineStep index={history.length} isLast tone="upcoming" icon={<FiClock className="size-4" />}>
          <span className="text-caption font-medium text-content">{upcoming}</span>
        </InvoiceTimelineStep>
      )}
    </InvoiceTimelineList>
  );
}
