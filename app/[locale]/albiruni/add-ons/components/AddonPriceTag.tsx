"use client";

import { Badge } from "@/app/components/shared/Badge";
import { useAddonPrice } from "@/app/components/shared/addons/useAddonPrice";
import type { AddonPrice } from "@/lib/addons";

export interface AddonPriceTagProps {
  price: AddonPrice;
}

export function AddonPriceTag({ price }: AddonPriceTagProps) {
  const formatPrice = useAddonPrice();

  return <Badge variant={price === null ? "success" : "secondary"}>{formatPrice(price)}</Badge>;
}
