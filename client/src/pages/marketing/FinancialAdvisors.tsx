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
import heroFinancialAdvisorsImage from "../../assets/hero-financial-advisors.jpg";
import beforeAfterImage from "../../assets/financial-advisors-before-after.jpg";
import fourWaysImage from "../../assets/financial-advisors-four-ways.jpg";
import campaignFlowImage from "../../assets/financial-advisors-campaign-flow.jpg";
import addedValueImage from "../../assets/financial-advisors-added-value.jpg";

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
    title: "Registrants Never Attend",
    description: "Workshop registration lists fill while seats stay empty.",
  },
  {
    mark: "02",
    title: "Attendees Delay the Personal Conversation",
    description: "Prospects value the education but postpone the discovery meeting.",
  },
  {
    mark: "03",
    title: "Qualified Prospects Compare Fees First",
    description: "Cost becomes the focus before the value is understood.",
  },
  {
    mark: "04",
    title: "Clients Go Quiet Between Reviews",
    description: "Relationships lose momentum without touchpoints around reviews and life events.",
  },
];

const PROCESS_STEPS = [
  {
    mark: "1",
    title: "Choose a Planning Moment",
    description: "Workshop, discovery conversation, onboarding milestone, annual review, or other relationship moment.",
    icon: SearchIcon,
  },
  {
    mark: "2",
    title: "Match an Incentive",
    description: "Select the experience that fits the stage, audience, and campaign.",
    icon: CertificateIcon,
  },
  {
    mark: "3",
    title: "Share the Invitation",
    description: "Use campaign links, email, SMS, QR codes, or print.",
    icon: MegaphoneIcon,
  },
  {
    mark: "4",
    title: "Blue Sky Incentives Fulfills the Incentive",
    description: "Blue Sky Incentives manages certificate redemption and fulfillment.",
    icon: CheckIcon,
  },
];

const SUGGESTED_PAIRINGS = [
  { title: "Dining or Hotel Savings Card", description: "Suggested for educational-event registration and discovery follow-up." },
  { title: "Smart Device Voucher", description: "Suggested for a focused planning-event campaign." },
  { title: "Airfare Plus Hotel Stay", description: "Suggested for a new-client welcome or relationship milestone." },
  { title: "Resort or Mexico-Style Stay", description: "Suggested for annual-review reactivation or appreciation." },
  {
    title: "Cruise Certificate",
    description: "Suggested for distinctive appreciation or a private thank-you after a voluntary introduction.",
  },
];

const CLIENT_STAGES = [
  {
    mark: "01",
    label: "Attract",
    description: "Make a planning-event invitation more noticeable.",
    pairing: "$100 Dining Certificate or $200 Hotel Savings Card.",
  },
  {
    mark: "02",
    label: "Welcome",
    description: "Mark a new planning relationship after an agreed milestone.",
    pairing: "Airfare Plus Hotel Stay Certificate.",
  },
  {
    mark: "03",
    label: "Reconnect",
    description: "Use an annual review, life event, or dormant relationship as a reason to check in.",
    pairing: "Resort Stay or Mexico-style experience.",
  },
  {
    mark: "04",
    label: "Appreciate",
    description: "Recognize a longstanding client, or thank someone after a voluntary introduction.",
    pairing: "Cruise experience or unexpected thank-you — never an advance reward offer.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "How can advisors use incentives in prospect and client communication?",
    answer: "Pair an incentive with a genuine moment — an event, discovery follow-up, welcome, review, or appreciation campaign.",
  },
  {
    question: "Do we have to run a workshop?",
    answer:
      "No. Workshops are one example; Blue Sky Incentives also supports discovery, onboarding, reviews, reactivation, and appreciation.",
  },
  {
    question: "Can we mix and match incentives?",
    answer: "Yes. Pairings are suggestions — choose what fits your audience and approach.",
  },
  {
    question: "What does Blue Sky Incentives handle?",
    answer:
      "Blue Sky Incentives supplies certificates and manages redemption and fulfillment; your firm manages communication, advice, and the relationship.",
  },
  {
    question: "How should our firm review an incentive campaign?",
    answer: "Review the audience, message, incentive, timing, and required disclosures against your firm's policies before launch.",
  },
];

export function FinancialAdvisors() {
  usePageTitle("Incentives for Financial Advisors");
  return (
    <>
      <ImageHero
        image={heroFinancialAdvisorsImage}
        imageAlt="A financial advisor smiling and handing a retirement-planning couple a promotional vacation certificate for airfare plus hotel stay"
        eyebrow="For Financial Advisors & RIAs"
        title="Attract More Prospective Clients to Your Financial Advisory Firm With Vacation, Dining & Cruise Incentives"
        subtitle="Pair workshops, discovery talks, and client milestones with a Blue Sky Incentives experience. Advice stays central — Blue Sky Incentives adds a memorable experience around each relationship moment."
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
        title="An Established Incentive Provider Behind Every Planning Campaign"
        subtitle="Blue Sky Incentives helps supply, distribute, and fulfill experiences that make invitations and appreciation moments more memorable."
      >
        <StatsGrid stats={STATS} />
        <ClosingNote>
          An established incentive provider with more than two decades supplying and fulfilling
          promotional incentives for businesses.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="The Real Problem"
        title="A Full Workshop Is Not the Same as a Full Calendar."
        subtitle="Education attracts attention, but interest must still become a real conversation and an ongoing relationship."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          Blue Sky Incentives strengthens your existing invitation and adds ways to welcome,
          reconnect, and show appreciation.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="How Blue Sky Incentives Works"
        title="One Planning Moment. One Well-Matched Incentive. A More Memorable Experience."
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
        id="financial-advisors-before-after"
        eyebrow="Before / After the Offer"
        title="Same Planning Workshop. A Stronger Reason to Attend."
      >
        <MediaFrame
          src={beforeAfterImage}
          alt="Before and after: the same Retirement Planning Workshop registration page, now offering a choice of a $100 Dining Certificate or $200 Hotel Savings Card from Blue Sky Incentives"
        />
        <PriceComparison
          before={{
            badge: "Before",
            value: "Educational Workshop Invitation",
            points: [
              "The topic remains genuinely useful",
              "The invitation competes with a busy calendar",
              "Registration doesn't guarantee attendance",
            ],
            closing: "Strong substance, little reason to follow through.",
          }}
          after={{
            badge: "With Blue Sky Incentives",
            value: "Workshop + Suggested Engagement Pairing",
            points: [
              "Offer an optional $100 Dining Certificate or $200 Hotel Savings Card",
              "Keep the education and planning guidance central",
              "Give the invitation a more memorable finish",
            ],
            closing: "Same value. A more noticeable invitation.",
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
        title="Use the Right Incentive for the Right Client Moment"
        subtitle="An illustrative progression from event engagement to relationship appreciation. Blue Sky Incentives supplies and fulfills the incentives."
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
          These are examples, not fixed rules. Mix and match Blue Sky Incentives to fit your
          audience and policies.
        </DisclaimerNote>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <a href="#financial-advisors-before-after">
            <Button variant="secondary">See the Before &amp; After</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Four Ways to Support the Client Relationship."
        subtitle="Use a different experience at each stage, from first interest to long-term appreciation."
      >
        <div className="feature-grid">
          {CLIENT_STAGES.map((stage) => (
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
            alt="Four ways to use Blue Sky Incentives across the advisory relationship: Attract with a $100 Dining Certificate or $200 Hotel Savings Card, Welcome with an Airfare + Hotel Stay Certificate, Reconnect with a 7-Night Resort Stay or Mexico Beach Certificate, and Appreciate with a 4-Night Cruise"
          />
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Firm"
        title="Create, Distribute, and Manage Planning Campaigns Without More Administrative Work."
        subtitle="Build workshop, discovery, review, and appreciation campaigns, then share them through the channels your firm already uses."
      >
        <MediaFrame
          src={campaignFlowImage}
          alt="Create, distribute and manage advisory incentive campaigns across email, SMS, landing link, QR code, printable PDF and website banner: Planning Workshop paired with Dining or Hotel Savings, New Client Welcome paired with Airfare + Hotel, and Annual Review paired with a Resort Stay — Blue Sky Incentives supplies and fulfills the incentives"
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
              Build workshop, discovery, review, and appreciation campaigns; share via email, SMS,
              landing links, QR codes, and printables.
            </p>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Manage and Fulfill</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Track participation and redemption while Blue Sky Incentives supplies and fulfills
              the experience.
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
        title="Keep the Value of Your Advice. Add an Experience They Remember."
        subtitle="A well-matched Blue Sky Incentives experience adds value without reducing your service to a fee comparison."
      >
        <MediaFrame
          src={addedValueImage}
          alt="A fee-only comparison of three advisory firm websites with similar, unanswered fee questions, versus a personalized financial planning agenda paired with a separate Airfare + Hotel Stay vacation certificate from Blue Sky Incentives"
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
              <li>Lowering fees to feel different</li>
              <li>The first conversation centers on price</li>
              <li>Professional guidance becomes harder to distinguish</li>
            </ul>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Add Value With Blue Sky Incentives</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>Keep advice and professional judgment central</li>
              <li>Choose an incentive suited to the moment</li>
              <li>Add an experience without promising an investment outcome</li>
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
        title="Questions Financial Advisors & RIAs Ask"
        subtitle="Still have a question about how incentives fit your planning-practice marketing?"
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
        title="Make the Next Planning Conversation More Memorable."
        subtitle="Choose the relationship moment, match the experience, and let Blue Sky Incentives supply and fulfill the incentive."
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
