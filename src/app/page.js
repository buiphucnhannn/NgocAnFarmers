import HomeHero from "@/components/sections/home/HomeHero";
import CategoryShowcase from "@/components/sections/home/CategoryShowcase";
import OccasionSection from "@/components/sections/home/OccasionSection";
import FeaturedProducts from "@/components/sections/home/FeaturedProducts";
import OcopStory from "@/components/sections/home/OcopStory";
import RitualBand from "@/components/sections/home/RitualBand";
import BudgetSection from "@/components/sections/home/BudgetSection";
import HomemadeSection from "@/components/sections/home/HomemadeSection";
import ProcessSection from "@/components/sections/home/ProcessSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CategoryShowcase />
      <OccasionSection />
      <FeaturedProducts />
      <OcopStory />
      <RitualBand />
      <BudgetSection />
      <HomemadeSection />
      <ProcessSection />
    </>
  );
}
