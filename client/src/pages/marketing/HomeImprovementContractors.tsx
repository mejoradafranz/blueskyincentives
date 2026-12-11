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
import heroHomeImprovementContractorsImage from "../../assets/hero-home-improvement-contractors.jpg";
import beforeAfterImage from "../../assets/home-improvement-before-after.jpg";
import fourWaysImage from "../../assets/home-improvement-four-ways.jpg";
import campaignFlowImage from "../../assets/home-improvement-campaign-flow.jpg";
import addedValueImage from "../../assets/home-improvement-added-value.jpg";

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
    title: "Paid Leads Never Schedule a Visit",
    description: "Inquiries can disappear before an in-home design conversation.",
  },
  {
    mark: "02",
    title: "Hours Invested in Estimates Stall",
    description: "Measuring, scope planning, and product choices happen before a signed agreement.",
  },
  {
    mark: "03",
    title: "Side-by-Side Bids Reduce Craftsmanship to Price",
    description: "Detailed service can look like just another number.",
  },
  {
    mark: "04",
    title: "Finished Projects Lose Their Follow-Up",
    description: "Without an appreciation or anniversary touchpoint, homeowners may forget who did the work.",
  },
];

const PROCESS_STEPS = [
  {
    mark: "1",
    title: "Pick a Project Moment",
    description: "Consultation, proposal decision, completion, anniversary, or future-project conversation.",
    icon: SearchIcon,
  },
  {
    mark: "2",
    title: "Match an Incentive",
    description: "Choose an experience suited to project stage, audience, and economics.",
    icon: CertificateIcon,
  },
  {
    mark: "3",
    title: "Share Through Your Outreach",
    description: "Use existing ads, email, SMS, landing pages, QR codes, and printables.",
    icon: MegaphoneIcon,
  },
  {
    mark: "4",
    title: "Blue Sky Incentives Fulfills While You Build",
    description: "Blue Sky Incentives manages redemption and fulfillment.",
    icon: CheckIcon,
  },
];

const SUGGESTED_PAIRINGS = [
  { title: "Dining or Hotel Savings Card", description: "Suggested for design-consultation engagement." },
  { title: "Smart Device Voucher", description: "Suggested for a focused homeowner campaign." },
  { title: "Airfare Plus Hotel Stay", description: "Suggested for a clearly communicated eligible project promotion." },
  { title: "Resort, Mexico, or All-Inclusive Stay", description: "Suggested for selected projects or past-client reconnection." },
  {
    title: "Cruise Certificate",
    description: "Suggested for project appreciation or a private thank-you after a voluntary introduction.",
  },
];

const PROJECT_STAGES = [
  {
    mark: "01",
    label: "Attract",
    description: "Turn website, home-show, and referral interest into design conversations.",
    pairing: "Dining Certificate or Hotel Savings Card.",
  },
  {
    mark: "02",
    label: "Win",
    description: "Add an experience to an eligible project promotion while keeping scope central.",
    pairing: "Airfare Plus Hotel Stay or Resort Stay.",
  },
  {
    mark: "03",
    label: "Reconnect",
    description: "Use anniversaries or seasonal campaigns to open a conversation about the next update.",
    pairing: "Mexico or All-Inclusive Stay, where appropriate.",
  },
  {
    mark: "04",
    label: "Appreciate",
    description: "Recognize completed-project clients, or thank someone after a voluntary introduction.",
    pairing: "Cruise experience, never an advance reward offer.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "How can Blue Sky Incentives support estimates or design consultations?",
    answer: "Pair a modest incentive with a consultation campaign while keeping the visit focused on needs and scope.",
  },
  {
    question: "How do we choose an incentive for a project?",
    answer: "Consider project stage, audience, timing, and economics — the examples are mix-and-match suggestions.",
  },
  {
    question: "Can Blue Sky Incentives support after-project appreciation?",
    answer: "Yes — completion or anniversary campaigns can feature a suitable experience.",
  },
  {
    question: "What does Blue Sky Incentives handle?",
    answer:
      "Blue Sky Incentives supplies certificates and manages redemption and fulfillment. Your team handles the promotion, project, and relationship.",
  },
  {
    question: "Does the incentive replace a discount?",
    answer: "No. It's an added experience — pricing and promotions stay separate.",
  },
  {
    question: "Can we mix and match incentives?",
    answer: "Yes, choose among available experiences to fit your project, audience, timing, and margin.",
  },
];

export function HomeImprovementContractors() {
  usePageTitle("Incentives for Home Improvement Contractors");
  return (
    <>
      <ImageHero
        image={heroHomeImprovementContractorsImage}
        imageAlt="A contractor showing cabinet samples to a homeowner couple holding a promotional 7-night resort stay vacation certificate during a design consultation"
        eyebrow="For Home Improvement Contractors"
        title="Win More Home Improvement Projects With Vacation, Dining & Cruise Incentives"
        subtitle="Pair design consultations, proposals, and post-project relationships with a Blue Sky Incentives experience — workmanship, scope, and trust stay central. Blue Sky Incentives supplies and fulfills the incentive."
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
        title="An Established Incentive Provider Behind Every Project Campaign"
        subtitle="Blue Sky Incentives helps supply, distribute, and fulfill incentives behind every project campaign."
      >
        <StatsGrid stats={STATS} />
        <ClosingNote>
          An established incentive provider with more than two decades supplying and fulfilling
          promotional incentives for businesses.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="The Real Problem"
        title="The Estimate Is Not the Hardest Part. Being Chosen Is."
        subtitle="Delayed conversations and forgotten follow-ups leave project value behind."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          Blue Sky Incentives adds an offer layer to the existing project journey and does not
          replace good work or clear scope.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="How Blue Sky Incentives Works"
        title="One Project Moment. One Well-Matched Incentive. A More Memorable Offer."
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
        id="home-improvement-contractors-before-after"
        eyebrow="Before / After the Offer"
        title="Same Design Consultation. A Stronger Reason to Book It."
      >
        <MediaFrame
          src={beforeAfterImage}
          alt="Before and after: the same kitchen remodel design consultation booking page, now offering a choice of a $100 Dining Certificate or $200 Hotel Savings Card from Blue Sky Incentives"
        />
        <PriceComparison
          before={{
            badge: "Before",
            value: "Standard Free Estimate Invitation",
            points: [
              "Reads like another consultation offer",
              "Expertise isn't yet experienced by the homeowner",
              "The inquiry can stall before it's scheduled",
            ],
            closing: "A common offer, easy to put off.",
          }}
          after={{
            badge: "With Blue Sky Incentives",
            value: "Expert Consultation + Engagement Incentive",
            points: [
              "Pair the consultation with a Dining or Hotel Savings Card",
              "Keep the scope review unchanged",
              "Give the appointment a memorable finish",
            ],
            closing: "Same consultation. A stronger reason to book it.",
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
        title="Match the Experience to the Project Journey"
        subtitle="Options range from modest engagement offers to larger project and relationship experiences. Blue Sky Incentives supplies and fulfills the incentives."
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
          These are suggestions, not fixed rules. Mix and match Blue Sky Incentives to fit your
          project, audience, timing, and margin.
        </DisclaimerNote>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <a href="#home-improvement-contractors-before-after">
            <Button variant="secondary">See the Before &amp; After</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Four Ways to Support the Homeowner Journey."
        subtitle="Use a distinct experience at each stage of the project journey."
      >
        <div className="feature-grid">
          {PROJECT_STAGES.map((stage) => (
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
            alt="Four ways to use Blue Sky Incentives across the project journey: Attract with a $100 Dining Certificate or $200 Hotel Savings Card, Win with an Airfare + Hotel Stay or 7-Night Resort Stay, Reconnect with a Mexico Beach or All-Inclusive Stay, and Appreciate with a 4-Night Cruise"
          />
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Team"
        title="Create, Distribute, and Manage Project Campaigns Without Adding Office Work."
        subtitle="Build offers for consultations, proposal follow-up, and past homeowners, then share them through your existing channels."
      >
        <MediaFrame
          src={campaignFlowImage}
          alt="Create, distribute and manage remodeling incentive campaigns across email, SMS, landing link, QR code, printable PDF and website banner: Design Consultation paired with Dining or Hotel Savings, Project Proposal paired with Airfare + Hotel, and Project Anniversary paired with a Mexico Beach Stay — Blue Sky Incentives supplies and fulfills the incentives"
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
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Create and Distribute</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Build offers for consultations, proposal follow-up, and past homeowners, then share
              via email, SMS, landing links, QR codes, and printables.
            </p>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Manage and Fulfill</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Track participation and redemption while Blue Sky Incentives handles fulfillment.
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
        title="Add Value Without Discounting the Work."
        subtitle="Keep scope, materials, and service visible. The incentive is a separate value layer around the next step."
      >
        <MediaFrame
          src={addedValueImage}
          alt="Price-cut kitchen renovation quote with the same scope and thinner margin, versus the same kitchen renovation proposal with an added 7-Night Resort Stay certificate instead"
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
              <li>Reduce price to match another bid</li>
              <li>Cut margin to win the job</li>
              <li>Let craftsmanship compete only on price</li>
            </ul>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Add Value With Blue Sky Incentives</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>Keep scope, materials, and service visible</li>
              <li>Choose an experience suited to the eligible project</li>
              <li>Add value without promising every project qualifies</li>
              <li>Blue Sky Incentives manages fulfillment</li>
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
        title="Questions Home Improvement Contractors Ask"
        subtitle="Still have a question about how incentives fit your project marketing?"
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
        title="Give Homeowners More to Remember Than the Lowest Bid."
        subtitle="Choose the project moment, match the experience, and let Blue Sky Incentives supply and fulfill it."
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
