import { StepNumber } from "@/app/components/shared/tiles/StepNumber";

export interface AfterSubmitStepProps {
  step: number;
  title: string;
  text: string;
}

export function AfterSubmitStep({ step, title, text }: AfterSubmitStepProps) {
  return (
    <li className="flex items-start gap-3">
      <StepNumber step={step} variant="brand" />
      <div className="min-w-0 space-y-0.5">
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="text-caption text-navy-200">{text}</p>
      </div>
    </li>
  );
}
