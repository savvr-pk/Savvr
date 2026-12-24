import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { JoinUs } from "@/components/sections/JoinUs";
import { Kitchens } from "@/components/sections/Kitchens";
import { Preloader } from "@/components/sections/Preloader";
import { Questions } from "@/components/sections/Questions";
import { Story } from "@/components/sections/Story";
import { QUESTIONS } from "@/content/home";
import { DIRECTION } from "@/content/version";

export default function Home() {
  return (
    <>
      <Preloader />
      <Hero />
      <Story direction={DIRECTION} />
      <HowItWorks direction={DIRECTION} />
      <Kitchens />
      <JoinUs />
      <Questions id="questions" title={QUESTIONS.title} items={QUESTIONS.items} />
    </>
  );
}
