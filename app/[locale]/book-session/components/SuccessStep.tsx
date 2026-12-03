"use client";

import { useTranslations } from "next-intl";
import { BackHomeButton } from "@/app/components/shared/BackHomeButton";
import { SuccessPanel } from "@/app/components/shared/SuccessPanel";
import type { MeetingType } from "../data/bookingData";

export interface SuccessStepProps {
  dateLabel: string;
  timeLabel: string;
  meetingType: MeetingType;
}

export function SuccessStep({ dateLabel, timeLabel, meetingType }: SuccessStepProps) {
  const t = useTranslations("booking");

  return (
    <SuccessPanel
      title={t("success.title")}
      subtitle={t("success.subtitle")}
      details={[
        { label: t("summary.date"), value: dateLabel },
        { label: t("summary.time"), value: timeLabel },
        { label: t("summary.meeting"), value: t(`meetingTypes.${meetingType}`), emphasis: true },
      ]}
    >
      <BackHomeButton fullWidth>{t("success.backHome")}</BackHomeButton>
    </SuccessPanel>
  );
}
