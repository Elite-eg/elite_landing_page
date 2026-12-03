"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { MeetingType } from "../data/bookingData";
import { useBookingSchedule } from "../hooks/useBookingSchedule";
import { DetailsStep, type BookingFormData } from "./DetailsStep";
import { ScheduleStep } from "./ScheduleStep";
import { StepPills, type BookingStep } from "./StepPills";
import { SuccessStep } from "./SuccessStep";

/** `phoneCountry: ""` = automatic code (the visitor's country). */
const EMPTY_FORM: BookingFormData = { name: "", phoneCountry: "", phone: "", email: "", company: "", notes: "" };

export function BookingWidget() {
  const schedule = useBookingSchedule();

  const [step, setStep] = useState<BookingStep>("schedule");
  const [meetingType, setMeetingType] = useState<MeetingType>("video");
  const [formData, setFormData] = useState<BookingFormData>(EMPTY_FORM);

  // TODO(api): the backend isn't live, so a booking is confirmed without being sent. Then send
  // { date: schedule.selectedDateIso, time: schedule.selectedTime, meetingType, ...details } with
  // postRequest(API_ENDPOINTS.bookSession, …) and show toast.error(t("booking.errorToast")) when it fails.
  const submitBooking = async () => setStep("success");

  return (
    <div className="flex w-full flex-col gap-[1.125rem] rounded-[1.625rem] bg-surface p-5 text-body shadow-widget sm:p-7">
      <StepPills step={step} onSelectStep={setStep} />

      <AnimatePresence mode="wait">
        {step === "schedule" && (
          <ScheduleStep
            key="schedule"
            schedule={schedule}
            meetingType={meetingType}
            onMeetingTypeChange={setMeetingType}
            onNext={() => setStep("details")}
          />
        )}

        {step === "details" && (
          <DetailsStep
            key="details"
            defaultValues={formData}
            onChange={setFormData}
            onBack={() => setStep("schedule")}
            onSubmit={submitBooking}
          />
        )}

        {step === "success" && (
          <SuccessStep
            key="success"
            dateLabel={schedule.selectedDateLabel}
            timeLabel={schedule.selectedTimeLabel}
            meetingType={meetingType}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
