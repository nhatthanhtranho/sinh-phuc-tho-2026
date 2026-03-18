import {About} from "@/src/components/Home/About";
import { HomeBanner } from "@/src/components/Home/HomeBanner";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 md:gap-10">
      <HomeBanner />
      
      <About/>
    </div>
  );
}
