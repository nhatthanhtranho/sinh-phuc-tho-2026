import { About } from "@/src/components/Home/About";
import { HomeBanner } from "@/src/components/Home/HomeBanner";
import { ProductSection } from "@/src/components/Home/ProductSection";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 md:gap-10">
      <HomeBanner />
      <About />
      <ProductSection />
    </div>
  );
}
