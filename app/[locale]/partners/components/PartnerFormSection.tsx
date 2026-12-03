"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { FormSection } from "@/app/components/shared/FormSection";
import { PARTNER_FORM_ID } from "../data/partnersData";
import type { SentPartnerApplication } from "../data/partnerSchema";
import { PartnerForm } from "./PartnerForm";
import { PartnerSuccess } from "./PartnerSuccess";

export function PartnerFormSection() {
  const [sent, setSent] = useState<SentPartnerApplication | null>(null);

  return (
    <FormSection id={PARTNER_FORM_ID}>
      <AnimatePresence mode="wait" initial={false}>
        {sent ? <PartnerSuccess key="success" application={sent} /> : <PartnerForm key="form" onSent={setSent} />}
      </AnimatePresence>
    </FormSection>
  );
}
