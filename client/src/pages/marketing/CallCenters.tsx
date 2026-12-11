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
import heroCallCentersImage from "../../assets/hero-call-centers.jpg";
import beforeAfterImage from "../../assets/call-centers-before-after.jpg";
import fourWaysImage from "../../assets/call-centers-four-ways.jpg";
import campaignFlowImage from "../../assets/call-centers-campaign-flow.jpg";
import addedValueImage from "../../assets/call-centers-added-value.jpg";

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
    title: "The Opening Offer Sounds Interchangeable",
    description: "Prospects get generic requests for their time, indistinguishable from the last ten calls they took.",
  },
  {
    mark: "02",
    title: "Booked Appointments Are Not Held Appointments",
    description: "A calendar slot doesn't guarantee attendance.",
  },
  {
    mark: "03",
    title: "The Close Becomes a Discount Discussion",
    description: "Price cuts become the default lever when nothing else sets the offer apart.",
  },
  {
    mark: "04",
    title: "Past Customers Are Difficult to Reactivate",
    description: "Generic check-ins give customers little reason to respond.",
  },
];

const PROCESS_STEPS = [
  {
    mark: "1",
    title: "Choose the Moment",
    description: "Pick a conversation, booking, meeting, purchase, or reactivation point.",
    icon: SearchIcon,
  },
  {
    mark: "2",
    title: "Match the Incentive",
    description: "Fit the experience to the prospect and the commitment requested.",
    icon: CertificateIcon,
  },
  {
    mark: "3",
    title: "Use Your Existing Channels",
    description: "Deliver the offer through your current calls, email, SMS, landing pages, QR codes, and reminders.",
    icon: MegaphoneIcon,
  },
  {
    mark: "4",
    title: "Blue Sky Incentives Handles Fulfillment",
    description: "Your team presents the offer. Blue Sky Incentives manages redemption.",
    icon: CheckIcon,
  },
];

const SUGGESTED_PAIRINGS = [
  { title: "$100 Dining Certificate", description: "Suggested for opening a receptive conversation." },
  { title: "$200 Hotel Savings Card", description: "Suggested for a kept appointment." },
  { title: "Airfare Plus Hotel Stay", description: "Suggested added value at purchase." },
  { title: "Resort Stay Voucher", description: "Suggested for a higher-perceived-value purchase." },
  { title: "4-Night Cruise Certificate", description: "Suggested for prior-customer reactivation." },
];

const OUTBOUND_STAGES = [
  {
    mark: "01",
    label: "Connect",
    description: "Keep a prospect engaged through the opening conversation.",
    pairing: "$100 Dining Certificate.",
  },
  {
    mark: "02",
    label: "Encourage Attendance",
    description: "Carry a benefit from booking through to a completed appointment.",
    pairing: "$200 Hotel Savings Card.",
  },
  {
    mark: "03",
    label: "Add Purchase Value",
    description: "Add value to the purchase decision without an automatic price cut.",
    pairing: "Airfare Plus Hotel Stay Certificate.",
  },
  {
    mark: "04",
    label: "Reactivate",
    description: "Give past customers a fresh reason to return.",
    pairing: "4-Night Cruise Certificate.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "Who receives the incentive?",
    answer: "The prospect or customer — not the sales rep or setter.",
  },
  {
    question: "Does Blue Sky Incentives replace our outbound systems?",
    answer:
      "No. Blue Sky Incentives supplies incentives and works alongside the dialers, CRM, and tools you already use.",
  },
  {
    question: "Can we use different incentives for different stages?",
    answer: "Yes — mix and match freely across your outreach, booking, purchase, and reactivation stages.",
  },
  {
    question: "How can we distribute the offer?",
    answer: "Through the channels you already use: calls, email, SMS, landing links, QR codes, print, and web.",
  },
  {
    question: "What does Blue Sky Incentives handle?",
    answer: "Certificates, redemption, and fulfillment. Your team owns outreach and sales.",
  },
  {
    question: "Can Blue Sky Incentives support customer reactivation?",
    answer: "Yes — with a relevant experience that reopens the conversation.",
  },
];

export function CallCenters() {
  usePageTitle("Incentives for Call Centers");
  return (
    <>
      <ImageHero
        image={heroCallCentersImage}
        imageAlt="An outbound sales rep on a video call smiling and holding up a promotional vacation certificate for airfare plus hotel stay"
        eyebrow="For Outbound Sales & Telemarketing Teams"
        title="Turn More Call Center Prospects Into Customers With Vacation, Dining & Cruise Incentives"
        subtitle="Add a Blue Sky Incentives experience at each stage, from outreach to reactivation, without cutting price. Blue Sky Incentives supplies and fulfills the prospect or customer incentive — your sales team owns the conversation."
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
        title="Two Decades of Incentive Fulfillment Behind Every Prospect Campaign"
        subtitle="Blue Sky Incentives supplies certificates and handles redemption, while your team runs outreach and sales."
      >
        <StatsGrid stats={STATS} />
        <ClosingNote>
          An established incentive provider with more than two decades supplying and fulfilling
          promotional incentives for businesses.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="The Real Problem"
        title="A Live Conversation Still Needs a Strong Reason to Continue."
        subtitle="Between the opening dial and the closed sale sit several moments where the conversation can quietly stall."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          Blue Sky Incentives adds a customer benefit to the next step while your team keeps control
          of the message and the sale.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="How Blue Sky Incentives Works"
        title="One Sales Moment. One Well-Matched Incentive. A Stronger Next Step."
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
        id="call-centers-before-after"
        eyebrow="Before / After"
        title="Same Appointment Ask. A More Memorable Reason to Keep It."
      >
        <MediaFrame
          src={beforeAfterImage}
          alt="Before and after: the same consultation follow-up text thread, now confirmed and paired with a $100 Dining Certificate from Blue Sky Incentives"
        />
        <PriceComparison
          before={{
            badge: "Before",
            value: "Book a Consultation",
            points: [
              "The rep explains the meeting and its value",
              "The prospect is asked to reserve time on their calendar",
              "The invite competes with everything else on their schedule",
            ],
            closing: "The appointment has value, but the next step is easy to skip.",
          }}
          after={{
            badge: "With Blue Sky Incentives",
            value: "Completed Appointment + Suggested Experience",
            points: [
              "Pair a $100 Dining Certificate with the kept appointment",
              "Carry the same offer through confirmation and reminder messages",
              "Keep your pitch and product positioning unchanged",
            ],
            closing: "Same appointment. A clearer reason to be there.",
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
        title="Match the Experience to the Prospect or Customer Moment"
        subtitle="Different outreach, booking, purchase, and reactivation campaigns can use different incentive types and values. Blue Sky Incentives supplies and fulfills the incentives."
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
          <a href="#call-centers-before-after">
            <Button variant="secondary">See the Before &amp; After</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Four Ways to Strengthen the Outbound Customer Journey"
        subtitle="Use a distinct experience at each stage rather than repeating one offer everywhere."
      >
        <div className="feature-grid">
          {OUTBOUND_STAGES.map((stage) => (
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
            alt="Four ways to use Blue Sky Incentives across the sales conversation: Connect with a $100 Dining Certificate, Hold with a $200 Hotel Savings Card, Close with an Airfare Plus Hotel Stay Certificate, and Reconnect with a 4-Night Cruise"
          />
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Team"
        title="Add the Offer to the Channels Your Sales Team Already Uses"
        subtitle="Create separate outreach, booking, purchase, and reactivation campaigns, then put each offer into the channels your team already works from."
      >
        <MediaFrame
          src={campaignFlowImage}
          alt="Incentive Campaign Workflow: Call Invitation paired with a $100 Dining Certificate, Appointment Confirmation paired with a $200 Hotel Savings Card, and Customer Follow-Up paired with an Airfare + Hotel Stay Certificate — Blue Sky Incentives supplies and fulfills the incentives"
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
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Campaign Distribution</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Use email, SMS, landing links, QR codes, printable materials, and website placements
              across outbound touchpoints.
            </p>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Certificate Supply and Fulfillment</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Your team runs the campaign and owns the conversation. Blue Sky Incentives supplies the
              certificate and manages redemption and fulfillment.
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
        title="Give the Customer More Value Without Defaulting to a Discount"
        subtitle="Keep your pitch and product positioning central. The incentive is a separate value layer around the next step."
      >
        <MediaFrame
          src={addedValueImage}
          alt="A price-only response tags a sales proposal with a discount sticker; with Blue Sky Incentives, the same sales proposal keeps its service value clear and adds an Airfare + Hotel Stay certificate alongside it instead"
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
              <li>Generic requests are easy to ignore</li>
              <li>Price concessions weaken the core offer</li>
              <li>Staff rewards don't move the prospect</li>
            </ul>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Add Value With Blue Sky Incentives</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>Direct the benefit to the customer</li>
              <li>Match the experience to the moment</li>
              <li>Keep the product central to the conversation</li>
              <li>Let Blue Sky Incentives fulfill the incentive</li>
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
        title="Questions Outbound Sales Teams Ask"
        subtitle="Still have a question about how incentives fit your outbound sales marketing?"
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
        title="Give Every Customer Conversation a More Memorable Next Step."
        subtitle="Strengthen your outbound sales marketing with high-value incentives while keeping your pitch and product at the center of the conversation."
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
