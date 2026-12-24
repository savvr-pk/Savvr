import type { Metadata } from "next";
import { BusinessForm } from "@/components/business/BusinessForm";
import { BusinessHero } from "@/components/business/BusinessHero";
import { Money } from "@/components/business/Money";
import { Steps } from "@/components/business/Steps";
import { WhoCanJoin } from "@/components/business/WhoCanJoin";
import { Questions } from "@/components/sections/Questions";
import { BUSINESS_QUESTIONS } from "@/content/business";

export const metadata: Metadata = {
  title: "Savvr for cafés, bakeries and restaurants in Lahore",
  description: "Sell the food you have left at closing as Surprise Bags. Free to join, 0% commission for your first 60 days, then 18% only on bags that sell.",
};

export default function Business() {
  return (
    <>
      <BusinessHero />
      <Steps />
      <Money />
      <Questions id="business-questions" title={BUSINESS_QUESTIONS.title} items={BUSINESS_QUESTIONS.items} above={<WhoCanJoin />} />
      <BusinessForm />
    </>
  );
}
