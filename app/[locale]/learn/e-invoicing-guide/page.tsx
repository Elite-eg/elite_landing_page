import { GuideLanding } from "@/app/components/shared/guide/GuideLanding";
import { guideMetadata } from "@/app/components/shared/guide/guideMetadata";

export const generateMetadata = guideMetadata("eInvoicing");

export default function EInvoicingGuidePage() {
  return <GuideLanding guide="eInvoicing" />;
}
