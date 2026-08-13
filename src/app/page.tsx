import { getProductBySlug } from "@/data/products";
import { IntroReveal } from "@/components/home/IntroReveal";
import { ScrollSequenceHero } from "@/components/motion/ScrollSequenceHero";
import { ManifestoReveal } from "@/components/home/ManifestoReveal";
import { CollectionGallery } from "@/components/home/CollectionGallery";
import { AdvisorTeaser } from "@/components/home/AdvisorTeaser";
import { DiscoverySetTeaser } from "@/components/home/DiscoverySetTeaser";
import { PersonalitiesEditorial } from "@/components/home/PersonalitiesEditorial";

export default function Home() {
  const heroProduct = getProductBySlug("ultima-copa");
  if (!heroProduct) return null;

  return (
    <>
      <IntroReveal />
      <ScrollSequenceHero product={heroProduct} />
      <ManifestoReveal />
      <CollectionGallery />
      <AdvisorTeaser />
      <DiscoverySetTeaser />
      <PersonalitiesEditorial />
    </>
  );
}
