import { BagSlider } from "@/components/sections/BagSlider";
import { GiantStory } from "@/components/sections/GiantStory";
import { Hero } from "@/components/sections/Hero";
import { JoinWaitlist } from "@/components/sections/JoinWaitlist";
import { Preloader } from "@/components/sections/Preloader";
import { Questions } from "@/components/sections/Questions";
import { WaveBand } from "@/components/sections/WaveBand";
import { QUESTIONS } from "@/content/home";

export default function Home() {
  return (
    <>
      <Preloader />
      <Hero />
      <WaveBand />
      <BagSlider />
      <GiantStory />
      <JoinWaitlist />
      <Questions id="questions" title={QUESTIONS.title} items={QUESTIONS.items} sign={{ ...QUESTIONS.shop, href: "/business" }} />
    </>
  );
}
