import { describe, expect, it } from "vitest";
import { localRecommend, rankProducts } from "@/lib/advisor/engine";
import { products } from "@/data/products";

describe("rankProducts", () => {
  it("is deterministic: same answers always produce the same order", () => {
    const answers = { family: "amaderado-seco" as const, presence: "expansiva" as const };
    const a = rankProducts(answers).map((r) => r.product.slug);
    const b = rankProducts(answers).map((r) => r.product.slug);
    expect(a).toEqual(b);
  });

  it("ranks the matching family highest when family + presence align", () => {
    const ranked = rankProducts({ family: "amaderado-seco", presence: "expansiva" });
    expect(ranked[0].product.slug).toBe("polvora");
  });

  it("penalizes products whose descriptors match an avoided note", () => {
    // pólvora leans into "ahumado" — avoiding it should knock it down the ranking
    const withoutAvoid = rankProducts({ family: "amaderado-seco" });
    const withAvoid = rankProducts({ family: "amaderado-seco", avoid: "ahumado" });
    const scoreWithout = withoutAvoid.find((r) => r.product.slug === "polvora")!.score;
    const scoreWith = withAvoid.find((r) => r.product.slug === "polvora")!.score;
    expect(scoreWith).toBeLessThan(scoreWithout);
  });

  it("never returns a negative affinity", () => {
    const ranked = rankProducts({ family: "floral-oscuro", avoid: "dulce" });
    for (const r of ranked) {
      expect(r.affinity).toBeGreaterThanOrEqual(0);
      expect(r.affinity).toBeLessThanOrEqual(100);
    }
  });

  it("ranks every product in the catalog", () => {
    const ranked = rankProducts({});
    expect(ranked).toHaveLength(products.length);
  });
});

describe("localRecommend", () => {
  it("only recommends products that exist in the catalog", () => {
    const result = localRecommend({ family: "ambarado-calido", occasion: "tarde-noche" });
    const slugs = products.map((p) => p.slug);
    expect(slugs).toContain(result.primarySlug);
    if (result.secondarySlug) expect(slugs).toContain(result.secondarySlug);
  });

  it("prefers an in-stock product as the primary recommendation", () => {
    // no-me-olvides has 0 stock in the catalog; steering answers toward it
    // should still surface an in-stock primary.
    const result = localRecommend({ family: "floral-oscuro", presence: "equilibrada" });
    const primary = products.find((p) => p.slug === result.primarySlug)!;
    expect(primary.stock).toBeGreaterThan(0);
  });

  it("returns a primary and a distinct secondary", () => {
    const result = localRecommend({ family: "oriental-especiado" });
    expect(result.secondarySlug).not.toBe(result.primarySlug);
  });

  it("marks the source as local", () => {
    const result = localRecommend({});
    expect(result.source).toBe("local");
  });

  it("provides at least one human-readable reason", () => {
    const result = localRecommend({ family: "acuatico-limpio", occasion: "diario" });
    expect(result.reasons.length).toBeGreaterThan(0);
  });
});
