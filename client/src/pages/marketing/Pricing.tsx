import { Hero } from "../../components/marketing/Hero";
import { Section } from "../../components/marketing/Section";
import { PricingCard } from "../../components/marketing/PricingCard";
import { PricingPlans } from "../../components/marketing/PricingPlans";
import { usePageTitle } from "../../hooks/usePageTitle";

const TIERS = [
  {
    name: "Starter",
    description: "For a single team piloting a recognition program.",
    features: [
      "One active program",
      "Up to 50 enrolled employees",
      "Standard rewards catalog",
      "Email support",
    ],
  },
  {
    name: "Growth",
    description: "For companies running an ongoing incentive program company-wide.",
    features: [
      "Multiple concurrent programs",
      "Unlimited enrolled employees",
      "Custom rewards catalog",
      "Reporting & analytics dashboard",
      "Priority support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For larger organizations with custom requirements.",
    features: [
      "Everything in Growth",
      "Custom integrations",
      "Dedicated account manager",
      "Custom reporting",
    ],
  },
];

export function Pricing() {
  usePageTitle("Pricing");
  return (
    <>
      <Hero
        eyebrow="Pricing"
        title="Pricing that scales with your program."
        subtitle="Every plan includes the full platform — admin portal, employee portal, and rewards catalog."
      />

      <PricingPlans />

      <Section
        title="Compare Plan Tiers"
        subtitle="Every tier runs on the same membership pricing above — the difference is scale."
      >
        <div className="pricing-grid">
          {TIERS.map((tier) => (
            <PricingCard key={tier.name} {...tier} />
          ))}
        </div>
      </Section>
    </>
  );
}
