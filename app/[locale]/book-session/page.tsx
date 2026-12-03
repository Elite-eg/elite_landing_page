import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { BookingHero } from "./components/BookingHero";
import { NextStepsSection } from "./components/NextStepsSection";

export const generateMetadata = pageMetadata({ namespace: "booking.meta", path: ROUTES.bookSession });

export default function BookSessionPage() {
  return (
    <>
      <BookingHero />
      <NextStepsSection />
    </>
  );
}
