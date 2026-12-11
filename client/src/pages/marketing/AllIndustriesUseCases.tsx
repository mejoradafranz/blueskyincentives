import { Link } from "react-router-dom";
import { Hero } from "../../components/marketing/Hero";
import { Section } from "../../components/marketing/Section";
import { FeatureCard } from "../../components/marketing/FeatureCard";
import { Button } from "../../components/ui/Button";
import { INDUSTRIES, CATEGORY_ORDER } from "../../data/industries";
import { usePageTitle } from "../../hooks/usePageTitle";
import { DisclaimerNote } from "../../components/marketing/IndustryPageKit";

const GOALS = [
  {
    mark: "01",
    title: "Generate More Leads",
    description: "Turn marketing spend into qualified responses with an incentive that's worth acting on.",
  },
  {
    mark: "02",
    title: "Increase Sales & Conversions",
    description: "Add value to the close without just cutting your price.",
  },
  {
    mark: "03",
    title: "Increase Repeat Business & Retention",
    description: "Give customers a reason to come back instead of going quiet.",
  },
  {
    mark: "04",
    title: "Generate More Referrals",
    description: "Make referring you worth a customer's time.",
  },
];

export function AllIndustriesUseCases() {
  usePageTitle("All Industries & Use Cases");
  return (
    <>
      <Hero
        eyebrow="Industry & Use-Case Library"
        title="How Businesses Use Blue Sky Incentives"
        subtitle="See how high-value incentives generate leads, close more sales, increase retention and drive referrals — across the industries we support."
        actions={
          <>
            <Link to="/contact">
              <Button>Start Risk-Free</Button>
            </Link>
            <Link to="/demo">
              <Button variant="secondary">Watch the Instant Demo</Button>
            </Link>
          </>
        }
      />

      <Section
        eyebrow="Start With the Result You Want to Improve"
        title="Every Campaign Adds Value to the Customer's Next Action."
      >
        <div className="feature-grid">
          {GOALS.map((g) => (
            <FeatureCard key={g.title} {...g} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Find Your Industry"
        title="Industry Use Cases"
        subtitle={`Showing all ${INDUSTRIES.length} industries across ${CATEGORY_ORDER.length} categories.`}
      />

      {CATEGORY_ORDER.map((category, index) => {
        const industriesInCategory = INDUSTRIES.filter((i) => i.category === category);
        if (industriesInCategory.length === 0) return null;
        return (
          <Section
            key={category}
            tone={index % 2 === 1 ? "subtle" : "default"}
            title={`${category} (${industriesInCategory.length})`}
          >
            <div className="feature-grid">
              {industriesInCategory.map((i) => (
                <Link key={i.slug} to={`/industries/${i.slug}`} className="feature-card-link">
                  <FeatureCard mark={i.mark} title={i.navLabel} description={i.subtitle} />
                </Link>
              ))}
            </div>
          </Section>
        );
      })}

      <Section>
        <DisclaimerNote>
          Eligibility and campaign structures may vary by industry, state, carrier, payer, or
          regulatory requirements. Businesses are responsible for their own compliance.
        </DisclaimerNote>
      </Section>

      <Section
        title="Don't See Your Industry?"
        subtitle="Blue Sky Incentives can be adapted to almost any business that needs more leads, sales, repeat customers or referrals."
      >
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <Link to="/demo">
            <Button variant="secondary">Watch the Instant Demo</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Book 1 on 1 Demo</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
