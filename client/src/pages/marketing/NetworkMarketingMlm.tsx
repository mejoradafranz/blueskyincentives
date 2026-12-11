import { Link } from "react-router-dom";
import { ImageHero } from "../../components/marketing/ImageHero";
import { Section } from "../../components/marketing/Section";
import { CheckIcon } from "../../components/marketing/CheckIcon";
import { usePageTitle } from "../../hooks/usePageTitle";
import { SearchIcon, CertificateIcon, MegaphoneIcon } from "../../components/marketing/CampaignToolIcons";
import { PricingPlans } from "../../components/marketing/PricingPlans";
import { PlanInclusions } from "../../components/marketing/PlanInclusions";
import { MoneyBackGuarantee } from "../../components/marketing/MoneyBackGuarantee";
import {
  StatsGrid,
  ClosingNote,
  DisclaimerNote,
  GuaranteeNote,
  VideoPlaceholder,
  Gallery,
  StackedPoints,
  PriceComparison,
  MediaFrame,
  FaqAccordion,
} from "../../components/marketing/IndustryPageKit";
import { Button } from "../../components/ui/Button";
import smartDeviceImage from "../../assets/incentives/smart-device-vouchers.jpg";
import diningImage from "../../assets/incentives/dining-certificates.jpg";
import airfareHotelImage from "../../assets/incentives/airfare-hotel-stays.jpg";
import resortImage from "../../assets/incentives/resort-stays.jpg";
import hotelSavingsImage from "../../assets/incentives/hotel-savings.jpg";
import cruiseImage from "../../assets/incentives/cruise-certificates.jpg";
import beforeAfterImage from "../../assets/mlm-before-after.jpg";
import fourWaysImage from "../../assets/mlm-four-ways.jpg";
import campaignFlowImage from "../../assets/mlm-campaign-flow.jpg";
import addedValueImage from "../../assets/mlm-added-value.jpg";
import heroNetworkMarketingMlmImage from "../../assets/hero-network-marketing-mlm.jpg";

const INCENTIVE_GALLERY = [
  { src: smartDeviceImage, alt: "Smart-Device Vouchers" },
  { src: diningImage, alt: "Dining Certificates" },
  { src: airfareHotelImage, alt: "Airfare + Hotel Stays" },
  { src: resortImage, alt: "Resort Stays" },
  { src: hotelSavingsImage, alt: "Hotel Savings" },
  { src: cruiseImage, alt: "Cruise Certificates" },
];

const STATS = [
  { value: "20+", label: "Years In Business" },
  { value: "18k", label: "Clients Enrolled" },
  { value: "13M+", label: "Certificates Distributed" },
  { value: "1M+", label: "Incentives Redeemed" },
  { value: "29M+", label: "In Savings For Redeemers" },
  { value: "Thousands", label: "Of Satisfied Clients" },
];

const PROBLEM_POINTS = [
  {
    mark: "01",
    title: "An Opportunity Prospect Never Attends the Overview",
    description: "A promising conversation ends without a scheduled overview on the calendar.",
  },
  {
    mark: "02",
    title: "A Strong Overview Loses Follow-Up Momentum",
    description: "A completed overview can lose momentum without a reason to follow up again.",
  },
  {
    mark: "03",
    title: "A New Distributor Has No Campaign to Launch With",
    description: "A newly signed distributor is left to build their own activity from a blank page.",
  },
  {
    mark: "04",
    title: "Product Interest Stops Before Repeat Business",
    description: "A first purchase doesn't guarantee the next reorder.",
  },
];

const PROCESS_STEPS = [
  {
    mark: "1",
    title: "Choose the Growth Moment",
    description: "Pick an opportunity invitation, overview, launch, reorder, or retention point.",
    icon: SearchIcon,
  },
  {
    mark: "2",
    title: "Match the Experience",
    description: "Fit the incentive to the prospect, distributor, or customer moment.",
    icon: CertificateIcon,
  },
  {
    mark: "3",
    title: "Equip the Downline",
    description: "Share approved email, SMS, QR, landing-page, social, and printable assets.",
    icon: MegaphoneIcon,
  },
  {
    mark: "4",
    title: "Blue Sky Incentives Handles Fulfillment",
    description: "Your organization leads the business story. Blue Sky Incentives manages redemption.",
    icon: CheckIcon,
  },
];

const SUGGESTED_PAIRINGS = [
  { title: "Smart Device Voucher", description: "Suggested for focused field activation or customer acquisition." },
  { title: "$100 Dining Certificate", description: "Suggested for a product demo or an approachable first conversation." },
  { title: "Airfare Plus Hotel Stay", description: "Suggested for post-overview momentum or a significant first-customer campaign." },
  { title: "7-Night Resort Stay", description: "Suggested for a new-distributor launch or repeat-customer engagement." },
  { title: "$200 Hotel Savings Card", description: "Suggested for overview attendance or a retail follow-up." },
  { title: "4-Night Cruise Certificate", description: "Suggested for a major retention milestone or higher-value campaign." },
];

const GROWTH_STAGES = [
  {
    mark: "01",
    label: "Invite Prospects",
    description: "Give opportunity prospects a reason to attend the overview.",
    pairing: "$200 Hotel Savings Card.",
  },
  {
    mark: "02",
    label: "Support the Decision",
    description: "Add momentum after the overview without discounting the opportunity.",
    pairing: "Airfare Plus Hotel Stay Certificate.",
  },
  {
    mark: "03",
    label: "Equip the Downline",
    description: "Give new distributors an approved campaign kit to launch with.",
    pairing: "7-Night Resort Stay campaign kit.",
  },
  {
    mark: "04",
    label: "Grow Retail Customers",
    description: "Reward retention and repeat purchases on the product side.",
    pairing: "4-Night Cruise Certificate.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "Can Blue Sky Incentives support opportunity prospecting and recruiting campaigns?",
    answer: "Yes — approved campaigns can incentivize opportunity invitations and overview attendance.",
  },
  {
    question: "Can independent distributors use the campaigns?",
    answer:
      "Yes, through headquarters-approved campaigns built for the field — distributors don't create their own incentive offers.",
  },
  {
    question: "How can Blue Sky Incentives help activate a new distributor?",
    answer:
      "A ready-made campaign kit gives a new distributor something to launch with right away, instead of starting from a blank page.",
  },
  {
    question: "Can distributors resell Blue Sky Incentives certificates?",
    answer: "No. Distributors share approved campaigns; they do not resell or repackage the incentive.",
  },
  {
    question: "Can one program serve both recruiting and retail growth?",
    answer: "Yes — the same incentive library supports opportunity-side and retail-side campaigns.",
  },
  {
    question: "Can we mix different incentives?",
    answer:
      "Yes. Pairings can be mixed and matched by audience, stage, and budget — the suggestions on this page are a starting point, not a fixed rule.",
  },
];

export function NetworkMarketingMlm() {
  usePageTitle("Incentives for Network Marketing & MLM");
  return (
    <>
      <ImageHero
        image={heroNetworkMarketingMlmImage}
        imageAlt="A couple reviewing a promotional vacation certificate for airfare plus hotel stay with a network marketing opportunity presenter"
        eyebrow="For Network Marketing & Direct-Selling Growth"
        title="Grow Your Network Marketing Team and Customer Base With Vacation, Dining & Cruise Incentives"
        subtitle="Use Blue Sky Incentives for opportunity invitations, follow-up, demos, first purchases, reorders, and retention. Your organization leads the business story — Blue Sky Incentives supplies and fulfills the experience."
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
        tone="subtle"
        eyebrow="Trusted Track Record"
        title="An Established Incentive Provider Behind Every Approved Field Campaign"
        subtitle="Blue Sky Incentives supplies certificates and handles redemption behind every approved field campaign."
      >
        <StatsGrid stats={STATS} />
        <ClosingNote>
          An established incentive provider with more than two decades supplying and fulfilling
          promotional incentives for businesses.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="The Challenge"
        title="Interest Can Fade on Either Side of the Business."
        subtitle="Between the opportunity conversation and the repeat customer sit several moments where momentum quietly stalls."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          Blue Sky Incentives adds a separate, approved experience to the next step — your
          organization keeps control of the opportunity and product story.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="How Blue Sky Incentives Works"
        title="One Real Prospect or Customer Moment. One Approved Campaign. A Clearer Next Step."
      >
        <div
          style={{
            background: "linear-gradient(160deg, #0a1230 0%, #16306e 100%)",
            borderRadius: "var(--radius-lg)",
            padding: "48px 32px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 24,
            }}
          >
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.title}
                style={{
                  position: "relative",
                  background: "rgba(255, 255, 255, 0.08)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(255, 255, 255, 0.22)",
                  borderRadius: "var(--radius-lg)",
                  padding: "28px 24px",
                  boxShadow: "0 24px 48px rgba(0, 0, 0, 0.35)",
                  transform: i % 2 === 1 ? "translateY(-12px)" : "none",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "rgba(232, 200, 116, 0.14)",
                    color: "#e8c874",
                    marginBottom: 16,
                  }}
                >
                  <step.icon />
                </div>
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#e8c874", marginBottom: 8 }}>
                  {step.mark}
                </div>
                <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem", color: "#ffffff" }}>{step.title}</h3>
                <p style={{ margin: 0, fontSize: "0.92rem", color: "rgba(255, 255, 255, 0.9)", lineHeight: 1.55 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 40 }}>
            <Link to="/contact">
              <Button>Start Risk-Free</Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary">Speak With an Incentive Strategist</Button>
            </Link>
          </div>
        </div>
      </Section>

      <Section
        id="mlm-before-after"
        eyebrow="Before / After the Offer"
        title="Same Opportunity Overview. A Stronger Reason to Attend."
      >
        <MediaFrame
          src={beforeAfterImage}
          alt="Before and after: the same opportunity overview RSVP invitation, now paired with a $200 Hotel Savings Card from Blue Sky Incentives"
        />
        <PriceComparison
          before={{
            badge: "Before",
            value: "Opportunity Overview Invitation",
            points: [
              "The invitation explains the opportunity and asks for time",
              "The prospect is asked to attend without an added reason",
              "Follow-up competes with everything else on their schedule",
            ],
            closing: "The invitation has value, but attendance is easy to skip.",
          }}
          after={{
            badge: "With Blue Sky Incentives",
            value: "Overview Invitation + Suggested Experience",
            points: [
              "Pair a $200 Hotel Savings Card with the completed overview",
              "Use one approved invitation and follow-up path across the field",
              "Keep the opportunity story and compensation plan unchanged",
            ],
            closing: "Same overview. A clearer reason to attend and follow up.",
          }}
        />
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Book 1 on 1 Demo</Button>
          </Link>
        </div>
      </Section>

      <Section
        tone="subtle"
        eyebrow="Incentives"
        title="Match the Experience to the Moment on Both Growth Paths"
        subtitle="Different prospecting, launch, purchase, and retention campaigns can use different incentive types and values. Blue Sky Incentives supplies and fulfills the incentives."
      >
        <Gallery items={INCENTIVE_GALLERY} />
        <ul
          style={{
            listStyle: "none",
            margin: "40px auto 0",
            padding: 0,
            display: "grid",
            gap: 16,
            maxWidth: 640,
          }}
        >
          {SUGGESTED_PAIRINGS.map((pairing) => (
            <li key={pairing.title}>
              <span style={{ fontWeight: 700, color: "var(--color-text)" }}>{pairing.title}</span>
              <span style={{ color: "var(--color-text-muted)" }}> — {pairing.description}</span>
            </li>
          ))}
        </ul>
        <DisclaimerNote>
          These are suggested pairings, not fixed rules. Mix and match Blue Sky Incentives to fit
          your audience, campaign, timing, and economics.
        </DisclaimerNote>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <a href="#mlm-before-after">
            <Button variant="secondary">See the Before &amp; After</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Four Ways to Grow the Opportunity and Customer Sides Together"
        subtitle="Use a distinct experience at each stage rather than repeating one offer everywhere."
      >
        <div className="feature-grid">
          {GROWTH_STAGES.map((stage) => (
            <div key={stage.label} className="feature-card">
              <div className="feature-card__mark" aria-hidden="true">
                {stage.mark}
              </div>
              <h3 className="feature-card__title">{stage.label}</h3>
              <p className="feature-card__description">{stage.description}</p>
              <p
                style={{
                  margin: "14px 0 0",
                  paddingTop: 14,
                  borderTop: "1px solid var(--color-border)",
                  fontSize: "0.85rem",
                  fontStyle: "italic",
                  color: "var(--color-primary)",
                }}
              >
                Suggested pairing: {stage.pairing}
              </p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40 }}>
          <MediaFrame
            src={fourWaysImage}
            alt="Four ways to use Blue Sky Incentives in network marketing: Invite Prospects with a $200 Hotel Savings Card, Support the Decision with an Airfare + Hotel Stay Certificate, Equip the Downline with a 7-Night Resort Stay marketing kit, and Grow Retail Customers with a Cruise Certificate"
          />
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Team"
        title="Headquarters Approves. The Downline Shares. Blue Sky Incentives Fulfills."
        subtitle="One program supports both the opportunity side and the retail side, built on a fulfillment model made for the field."
      >
        <MediaFrame
          src={campaignFlowImage}
          alt="Headquarters approves campaign kits, the downline shares them by email, SMS, QR code and landing page, and Blue Sky Incentives fulfills the redemption and certificate for the opportunity prospect or retail customer"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 32,
            marginTop: 40,
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>One Program, Two Growth Paths</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Headquarters approves a single set of campaigns that serve both opportunity recruiting
              and retail customer growth.
            </p>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>A Field-Ready Fulfillment Model</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Your downline shares the approved campaign. Blue Sky Incentives supplies the
              certificate and manages redemption — distributors never resell the incentive.
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Book 1 on 1 Demo</Button>
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Added Value"
        title="Add Value Without Replacing the Real Story"
        subtitle="Keep the opportunity, products, and relationships central. The incentive is a separate value layer around the next step."
      >
        <MediaFrame
          src={addedValueImage}
          alt="The core opportunity and product offer stays the same; with Blue Sky Incentives, an Airfare + Hotel Stay certificate and a Hotel Savings Card are added alongside it for the opportunity invitation and the retail follow-up"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 32,
            marginTop: 40,
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Ordinary Approach</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>Generic invitations are easy to overlook</li>
              <li>Constant discounting can weaken perceived value</li>
              <li>Field-created offers can fragment the message</li>
            </ul>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Add Value With Blue Sky Incentives</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>A separate experience strengthens invitations</li>
              <li>Support follow-up without replacing the product story</li>
              <li>Keep the opportunity, products, and relationships central</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Social Proof"
        title="Hear It From Blue Sky Incentives Clients"
        subtitle="Real Blue Sky Incentives clients describing how incentives changed their marketing results."
      >
        <VideoPlaceholder />
      </Section>

      <PricingPlans />

      <Section>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Link to="/contact">
            <Button>Start Risk-Free — $799 Today</Button>
          </Link>
        </div>
        <GuaranteeNote>Protected by our 14-day money-back guarantee.</GuaranteeNote>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 20 }}>
          <Link to="/demo">
            <Button variant="secondary">Watch the Instant Demo</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Speak With an Incentive Strategist</Button>
          </Link>
        </div>
      </Section>

      <PlanInclusions />

      <Section tone="subtle">
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Link to="/pricing">
            <Button variant="secondary">See Everything Included</Button>
          </Link>
        </div>
      </Section>

      <MoneyBackGuarantee />

      <Section
        tone="subtle"
        eyebrow="Common Questions"
        title="Questions Network Marketing Organizations Ask"
        subtitle="Still have a question about how incentives fit your opportunity and retail marketing?"
      >
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
          <Link to="/contact">
            <Button variant="secondary">Speak With an Incentive Strategist</Button>
          </Link>
        </div>
        <FaqAccordion faqs={FAQS} />
      </Section>

      <Section
        tone="subtle"
        title="Give Opportunity Prospects and Retail Customers a More Memorable Reason to Take the Next Step."
        subtitle="Strengthen your opportunity and retail marketing with high-value incentives while keeping your business story and compensation plan at the center."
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
        <GuaranteeNote>Risk-Free 14-Day Money-Back Guarantee</GuaranteeNote>
      </Section>
    </>
  );
}
