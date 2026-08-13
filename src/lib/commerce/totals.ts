import { discoverySet } from "@/data/discovery-set";
import { siteConfig } from "@/data/site-config";
import type { CartLine, CartTotals, RedemptionResult } from "@/types/commerce";

export function calculateSubtotal(lines: CartLine[]): number {
  return round2(
    lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0),
  );
}

export function calculateItemCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

/**
 * Validates a redemption code against the current cart. The only code the
 * demo catalog knows about is the Discovery Set's own code, which discounts
 * its price off a full 50 ml bottle — conceptual "buy the set, it counts
 * toward a full perfume later" flow described in the brief.
 */
export function validateRedemptionCode(
  code: string,
  lines: CartLine[],
): RedemptionResult {
  const normalized = code.trim().toUpperCase();

  if (normalized !== discoverySet.redemptionCode) {
    return { ok: false, message: "Ese código no es válido." };
  }

  const hasFullBottle = lines.some((line) => line.item.kind === "product");
  if (!hasFullBottle) {
    return {
      ok: false,
      message:
        "Este código descuenta el Discovery Set al comprar un frasco de 50 ml — añade uno primero.",
    };
  }

  return {
    ok: true,
    message: `Código aplicado: −${discoverySet.redemptionValue} € por tu Discovery Set.`,
  };
}

export function calculateTotals(
  lines: CartLine[],
  appliedCode: string | null,
): CartTotals {
  const subtotal = calculateSubtotal(lines);
  const itemCount = calculateItemCount(lines);

  let discount = 0;
  if (appliedCode) {
    const validation = validateRedemptionCode(appliedCode, lines);
    if (validation.ok) {
      discount = Math.min(discoverySet.redemptionValue, subtotal);
    }
  }

  const discountedSubtotal = subtotal - discount;
  const shipping =
    discountedSubtotal >= siteConfig.freeShippingThreshold || discountedSubtotal === 0
      ? 0
      : siteConfig.shippingCost;
  const freeShippingRemaining = Math.max(
    0,
    round2(siteConfig.freeShippingThreshold - discountedSubtotal),
  );

  return {
    subtotal,
    discount,
    shipping,
    total: round2(discountedSubtotal + shipping),
    freeShippingRemaining,
    itemCount,
  };
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
