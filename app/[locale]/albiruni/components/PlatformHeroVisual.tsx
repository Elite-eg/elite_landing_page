import { AlbiruniStage } from "@/app/components/shared/albiruni-stage/AlbiruniStage";

/** The 850px stage scaled as one picture; each wrapper height shows its top 791px (where the Figma hero ends). */
export function PlatformHeroVisual() {
  return (
    <div className="flex h-[285px] justify-center sm:h-[490px] md:h-[601px] lg:h-[791px]">
      <AlbiruniStage className="origin-top scale-[0.36] sm:scale-[0.62] md:scale-[0.76] lg:scale-100 xl:me-20" />
    </div>
  );
}
