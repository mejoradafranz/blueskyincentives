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
import heroMortgageBrokersImage from "../../assets/hero-mortgage-brokers.jpg";
import beforeAfterImage from "../../assets/mortgage-brokers-before-after.jpg";
import fourWaysImage from "../../assets/mortgage-brokers-four-ways.jpg";
import campaignFlowImage from "../../assets/mortgage-brokers-campaign-flow.jpg";
import addedValueImage from "../../assets/mortgage-brokers-added-value.jpg";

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
    title: "Rate-Driven Ads Blur Together",
    description: "Price-focused messaging can make a lender seem interchangeable.",
  },
  {
    mark: "02",
    title: "Interested Buyers Don't Book the Workshop or Consultation",
    description: "Prospects may read an invitation and still not register.",
  },
  {
    mark: "03",
    title: "Scheduled Conversations Go Quiet",
    description: "Homebuyers may miss appointments or stop responding while comparing options.",
  },
  {
    mark: "04",
    title: "Past Borrowers Forget to Reconnect",
    description: "Without a reason to stay in touch, relationships fade.",
  },
];

const PROCESS_STEPS = [
  {
    mark: "1",
    title: "Choose a Real Customer Moment",
    description: "Start with a workshop, completed consultation, milestone, anniversary, or similar moment.",
    icon: SearchIcon,
  },
  {
    mark: "2",
    title: "Match the Incentive",
    description: "Pick an experience suited to the audience, timing, and economics.",
    icon: CertificateIcon,
  },
  {
    mark: "3",
    title: "Distribute Through Your Channels",
    description: "Use email, SMS, landing pages, QR codes, printables, and website placements.",
    icon: MegaphoneIcon,
  },
  {
    mark: "4",
    title: "Blue Sky Incentives Handles Fulfillment",
    description: "Your team delivers the certificate. Blue Sky Incentives manages redemption and fulfillment.",
    icon: CheckIcon,
  },
];

const SUGGESTED_PAIRINGS = [
  { title: "$100 / $200 Dining or Hotel Savings", description: "Suggested for lead response and workshop registration." },
  { title: "Airfare Plus Hotel Stay", description: "Suggested for a new-borrower milestone." },
  { title: "7-Night Resort Stay", description: "Suggested for another new-borrower experience." },
  { title: "Mexico Beach or All-Inclusive Stay", description: "Suggested for past-borrower appreciation." },
  { title: "Cruise Certificate", description: "Suggested for a private thank-you after an unsolicited introduction." },
];

const BORROWER_STAGES = [
  {
    mark: "01",
    label: "Attract",
    description: "Use a workshop or lead-response campaign to start a conversation.",
    pairing: "$100 Dining Certificate or $200 Hotel Savings Card.",
  },
  {
    mark: "02",
    label: "Welcome",
    description: "Mark a completed consultation or closing with a new-borrower experience.",
    pairing: "Airfare Plus Hotel Stay or 7-Night Resort Stay.",
  },
  {
    mark: "03",
    label: "Reconnect",
    description: "Use a home anniversary or past-borrower message to stay in touch.",
    pairing: "4-Night Mexico Luxury Beach Resort Stay or All-Inclusive Stay.",
  },
  {
    mark: "04",
    label: "Appreciate",
    description: "After a former borrower makes an unprompted introduction, send a private thank-you days later.",
    pairing: "Cruise Certificate, with no advance reward offer.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "Where can Blue Sky Incentives fit in homebuyer education?",
    answer: "A workshop can pair with an entry-stage incentive while the education stays the main reason to attend.",
  },
  {
    question: "Can our team select and mix different incentives?",
    answer: "Yes — the pairings are suggestions and can be mixed.",
  },
  {
    question: "How can our team distribute an offer?",
    answer: "Through email, SMS, landing links, QR codes, printable PDFs, and website banners.",
  },
  {
    question: "What does Blue Sky Incentives handle?",
    answer:
      "Blue Sky Incentives supplies and manages redemption and fulfillment. Your team runs the campaign and the borrower relationship.",
  },
  {
    question: "How can we stay in touch with past borrowers?",
    answer: "Anniversaries and appreciation campaigns, with experiences like a Mexico Beach or All-Inclusive Stay.",
  },
  {
    question: "What should we do after an organic introduction?",
    answer: "Send a private, unexpected thank-you days later — not promoted as an advance reward.",
  },
];

export function MortgageBrokers() {
  usePageTitle("Incentives for Mortgage Brokers");
  return (
    <>
      <ImageHero
        image={heroMortgageBrokersImage}
        imageAlt="A loan officer smiling and handing a homebuyer couple a promotional vacation certificate for airfare plus hotel stay during a mortgage consultation"
        eyebrow="For Mortgage Brokers & Loan Officers"
        title="Generate More Mortgage Consultations With Vacation, Dining & Cruise Incentives"
        subtitle="Give borrowers a memorable reason to engage and stay connected after closing. Guidance and loan terms stay central — Blue Sky Incentives supplies and fulfills the incentive."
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
        title="An Established Incentive Provider Behind Every Borrower Campaign"
        subtitle="Blue Sky Incentives helps supply, distribute, and fulfill experiences that make marketing more memorable."
      >
        <StatsGrid stats={STATS} />
        <ClosingNote>
          An established incentive provider with more than two decades supplying and fulfilling
          promotional incentives for businesses.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="The Real Problem"
        title="More Inquiries Mean Little If They Never Become Conversations."
        subtitle="Borrowers compare options, so the challenge is giving the right person a reason to start and continue a conversation."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          Keep the mortgage guidance clear, and add an experience that makes the invitation or
          milestone more memorable.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="How Blue Sky Incentives Works"
        title="One Borrower Moment. One Well-Matched Incentive. A More Memorable Experience."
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
        id="mortgage-brokers-before-after"
        eyebrow="Before / After the Offer"
        title="Same Homebuyer Workshop. A Stronger Reason to Register."
      >
        <MediaFrame
          src={beforeAfterImage}
          alt="Before and after: the same First-Time Homebuyer Workshop registration page, now offering a choice of a $100 Dining Certificate or $200 Hotel Savings Card from Blue Sky Incentives"
        />
        <PriceComparison
          before={{
            badge: "Before",
            value: "First-Time Homebuyer Workshop",
            points: [
              "Education is the draw of the invitation",
              "The page asks for attention among many options",
              "The invitation can blend in with everything else",
            ],
            closing: "Useful guidance, with no added reason to act now.",
          }}
          after={{
            badge: "With Blue Sky Incentives",
            value: "Workshop + Suggested Entry-Stage Pairing",
            points: [
              "Choose a $100 Dining Certificate or $200 Hotel Savings Card",
              "Keep the education and loan guidance unchanged",
              "Add a more memorable finish to the invitation",
            ],
            closing: "Same guidance. A more memorable invitation.",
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
        title="Use the Right Incentive for the Right Borrower Moment"
        subtitle="Different lead, milestone, and reconnection campaigns can use different incentive types and values. Blue Sky Incentives supplies and fulfills the incentives."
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
          <a href="#mortgage-brokers-before-after">
            <Button variant="secondary">See the Before &amp; After</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Four Ways to Use Incentives Across the Borrower Relationship."
        subtitle="Use a distinct experience at each stage, from first interest to long-term appreciation."
      >
        <div className="feature-grid">
          {BORROWER_STAGES.map((stage) => (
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
            alt="Four ways to use Blue Sky Incentives across the borrower relationship: Attract with a $100 Dining Certificate or $200 Hotel Savings Card, Welcome with Airfare + Hotel Stay or a 7-Night Resort Stay, Reconnect with a 4-Night Mexico Beach All-Inclusive Stay, and Appreciate with a 4-Night Cruise"
          />
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Team"
        title="Create, Distribute, and Manage Campaigns Without Adding Work to Your Team."
        subtitle="Create separate lead, new-borrower, and relationship campaigns, then put each offer into the channels your team already uses."
      >
        <MediaFrame
          src={campaignFlowImage}
          alt="Create, distribute and manage mortgage incentive campaigns across email, SMS, landing page link, QR code, printable PDF and website banner: Homebuyer Workshop paired with Dining or Hotel Savings, New Borrower Welcome paired with Airfare + Hotel Stay or a 7-Night Resort, and Home Anniversary paired with a Mexico Beach All-Inclusive Stay — Blue Sky Incentives supplies and fulfills the incentives"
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
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Distribution Built In</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Email, SMS, landing links, QR codes, printable PDFs, and website banners.
            </p>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Campaign Support and Fulfillment</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Your team creates the campaign. Blue Sky Incentives helps shape offers and creative,
              and supplies and fulfills the incentives.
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
        title="Add a Memorable Experience Without Making the Loan About a Giveaway."
        subtitle="Keep the Loan Estimate visible and terms central. The incentive is a separate value layer around the next step."
      >
        <MediaFrame
          src={addedValueImage}
          alt="A price-only pitch comparing lender websites by lower fees alone, versus a homebuyer consultation reviewing the real Loan Estimate alongside an added Airfare + Hotel Stay or 7-Night Resort Stay travel certificate"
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
              <li>Price-only messaging makes lenders look alike</li>
              <li>Borrowers still need clear terms and fees</li>
              <li>Loans should be compared on merit, not gifts</li>
            </ul>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Add Value With Blue Sky Incentives</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>Keep the Loan Estimate visible and terms central</li>
              <li>Keep guidance and professional judgment front and center</li>
              <li>Offer the incentive as a separate experience Blue Sky Incentives supplies and fulfills</li>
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
        title="Questions Mortgage Professionals Ask"
        subtitle="Still have a question about how incentives fit your borrower marketing?"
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
        title="Make Every Stage of the Borrower Relationship More Memorable."
        subtitle="Strengthen your borrower marketing with high-value incentives while keeping your guidance and loan terms at the center."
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
