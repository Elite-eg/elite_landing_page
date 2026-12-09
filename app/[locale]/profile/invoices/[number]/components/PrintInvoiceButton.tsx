"use client";

import { FiPrinter } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";

export interface PrintInvoiceButtonProps {
  label: string;
}

/**
 * Prints only the invoice (the site chrome and the side cards are `print:hidden`); "Save as PDF" in the print dialog
 * gives the tax invoice. TODO(api): a download of the backend's PDF, if it provides one.
 */
export function PrintInvoiceButton({ label }: PrintInvoiceButtonProps) {
  return (
    <Button variant="outline" icon={<FiPrinter />} iconPosition="start" onClick={() => window.print()}>
      {label}
    </Button>
  );
}
