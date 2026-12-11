import { Link } from "react-router-dom";
import { ImageHero } from "../../components/marketing/ImageHero";
import { Section } from "../../components/marketing/Section";
import { TrustHighlights } from "../../components/marketing/TrustHighlights";
import { ArrowRightIcon } from "../../components/marketing/ArrowRightIcon";
import { IncentiveLibrary } from "../../components/marketing/IncentiveLibrary";
import { GrowthWays } from "../../components/marketing/GrowthWays";
import { GetStarted } from "../../components/marketing/GetStarted";
import { IndustryPlaybooks } from "../../components/marketing/IndustryPlaybooks";
import { WhyHotelsParticipate } from "../../components/marketing/WhyHotelsParticipate";
import { DistributionTools } from "../../components/marketing/DistributionTools";
import { AICampaignTools } from "../../components/marketing/AICampaignTools";
import { TalkToStrategist } from "../../components/marketing/TalkToStrategist";
import { PricingPlans } from "../../components/marketing/PricingPlans";
import { PlanInclusions } from "../../components/marketing/PlanInclusions";
import { AgencyProgram } from "../../components/marketing/AgencyProgram";
import { MoneyBackGuarantee } from "../../components/marketing/MoneyBackGuarantee";
import { HelpOptions } from "../../components/marketing/HelpOptions";
import { Button } from "../../components/ui/Button";
import { usePageTitle } from "../../hooks/usePageTitle";
import heroHomeImage from "../../assets/hero-home-sales-event.jpg";

export function Home() {
  usePageTitle();
  return (
    <>
      <ImageHero
        image={heroHomeImage}
        imageAlt="A sales associate handing a customer a vacation certificate at checkout"
        eyebrow="The Future of Incentive Marketing Is Here"
        title={
          <>
            Generate More Leads,
            <br />
            Close More Sales &amp;
            <br />
            Bring Customers Back
          </>
        }
        subtitle="Add high-value incentives to your marketing—without discounting your product or fulfilling rewards yourself."
        actions={
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link to="/demo">
              <Button>
                Watch the Instant Demo <ArrowRightIcon />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary">Start Risk-Free</Button>
            </Link>
          </div>
        }
      />

      <TrustHighlights />

      <Section
        eyebrow="On-Demand Demo"
        title="See Exactly How Blue Sky Incentives Works"
        subtitle="See how businesses use high-value incentives to generate leads, close sales and drive repeat business."
      >
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/demo">
            <Button>Watch the Instant Demo</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Speak with an Incentive Agent</Button>
          </Link>
        </div>
      </Section>

      <IncentiveLibrary />

      <GrowthWays />

      <GetStarted />

      <IndustryPlaybooks />

      <WhyHotelsParticipate />

      <DistributionTools />

      <AICampaignTools />

      <TalkToStrategist />

      <PricingPlans />

      <PlanInclusions />

      <AgencyProgram />

      <MoneyBackGuarantee />

      <Section
        title="Ready to Put Blue Sky Incentives to Work?"
        subtitle="Watch the instant demo or start your Blue Sky Incentives membership today."
      >
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/demo">
            <Button>Watch the Instant Demo</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Start Risk-Free</Button>
          </Link>
        </div>
      </Section>

      <HelpOptions />
    </>
  );
}
