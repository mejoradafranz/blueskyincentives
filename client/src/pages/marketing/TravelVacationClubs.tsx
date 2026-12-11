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
import heroTravelVacationClubsImage from "../../assets/hero-travel-vacation-clubs.jpg";
import beforeAfterImage from "../../assets/travel-vacation-clubs-before-after.jpg";
import fourWaysImage from "../../assets/travel-clubs-four-ways.jpg";
import campaignFlowImage from "../../assets/travel-clubs-campaign-flow.jpg";
import addedValueImage from "../../assets/travel-clubs-added-value.jpg";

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
    title: "Travel Inquiries Stay Passive",
    description: "Prospects like the destination, but nothing gives them a reason to book a discovery conversation.",
  },
  {
    mark: "02",
    title: "Discovery Meetings Are Easy to Miss",
    description: "A scheduled meeting competes with daily priorities unless there's a compelling reason to keep it.",
  },
  {
    mark: "03",
    title: "Membership Value Gets Reduced to Price",
    description: "When the real benefits aren't landing, discounting becomes the only lever left to pull.",
  },
  {
    mark: "04",
    title: "Members and Lapsed Prospects Go Quiet",
    description: "Without a fresh reason to reconnect, both relationships quietly go inactive.",
  },
];

const PROCESS_STEPS = [
  {
    mark: "1",
    title: "Choose the Moment",
    description: "Inquiry, discovery meeting, membership decision, renewal, or reactivation.",
    icon: SearchIcon,
  },
  {
    mark: "2",
    title: "Match the Incentive",
    description: "Fit the audience, stage, timing, and commitment level.",
    icon: CertificateIcon,
  },
  {
    mark: "3",
    title: "Distribute the Campaign",
    description: "Use the email, SMS, landing pages, QR codes, print, and member communications you already run.",
    icon: MegaphoneIcon,
  },
  {
    mark: "4",
    title: "Blue Sky Incentives Handles Fulfillment",
    description: "Your club presents the offer. Blue Sky Incentives manages redemption and fulfillment.",
    icon: CheckIcon,
  },
];

const SUGGESTED_PAIRINGS = [
  { title: "$100 Dining Certificate", description: "Suggested for initial interest and early response." },
  { title: "$200 Hotel Savings Card", description: "Another approachable option for a first response." },
  { title: "Airfare Plus Hotel Stay", description: "Suggested for a completed discovery meeting." },
  { title: "4-Night Mexico Luxury Beach Resort Stay", description: "Suggested added value around the membership decision." },
  { title: "4-Night Cruise Certificate", description: "Suggested for renewal, appreciation, or reactivation." },
];

const MEMBER_JOURNEY_STAGES = [
  {
    mark: "01",
    label: "Create Interest",
    description: "Turn curiosity about the destination into a response.",
    pairing: "$100 Dining Certificate or $200 Hotel Savings Card.",
  },
  {
    mark: "02",
    label: "Encourage Discovery",
    description: "Motivate completion of the scheduled discovery meeting.",
    pairing: "Airfare Plus Hotel Stay Certificate.",
  },
  {
    mark: "03",
    label: "Add Membership Value",
    description: "Complement the membership decision without discounting it.",
    pairing: "4-Night Mexico Luxury Beach Resort Stay.",
  },
  {
    mark: "04",
    label: "Renew or Reactivate",
    description: "Reconnect members or lapsed prospects with a relevant invitation.",
    pairing: "4-Night Cruise Certificate.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "How is this different from vacation ownership or timeshare?",
    answer:
      "This page covers travel and vacation club memberships, not real estate or vacation ownership. If you run a timeshare or vacation-ownership sales floor, see our Timeshare & Vacation Ownership page instead.",
  },
  {
    question: "Where can Blue Sky Incentives fit in the member journey?",
    answer:
      "Anywhere there's a moment that matters: initial interest, the discovery meeting, the membership decision, renewal, appreciation, or reactivation.",
  },
  {
    question: "Can we mix different incentives?",
    answer:
      "Yes. Pairings can be mixed and matched by audience, timing, and campaign economics — the suggested pairings on this page are a starting point, not a fixed rule.",
  },
  {
    question: "Does the incentive replace explaining the club?",
    answer:
      "No. The incentive adds a reason to take the next step — your club's benefits and membership terms stay at the center of the conversation.",
  },
  {
    question: "How do we distribute the offer?",
    answer:
      "Through the channels you already use: email, SMS, landing page links, QR codes, print materials, and your website.",
  },
  {
    question: "What does Blue Sky Incentives handle?",
    answer:
      "Blue Sky Incentives supplies the certificate and manages redemption and fulfillment. Your team owns the campaign and the member relationship.",
  },
];

export function TravelVacationClubs() {
  usePageTitle("Incentives for Travel & Vacation Clubs");
  return (
    <>
      <ImageHero
        image={heroTravelVacationClubsImage}
        imageAlt="A couple reviewing travel destinations with a vacation club representative, who hands them a promotional vacation certificate"
        eyebrow="For Travel & Vacation Club Operators"
        title="Grow Your Travel or Vacation Club Membership With Vacation, Dining & Cruise Incentives"
        subtitle="Pair a Blue Sky Incentives experience with the path from travel inquiry to discovery meeting, membership decision, and ongoing engagement — keeping your club's value central. Blue Sky Incentives supplies and fulfills the incentive; your club owns the member relationship."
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
        title="Two Decades of Incentive Fulfillment Behind Every Membership Campaign"
        subtitle="Your club explains the offer and owns the relationship, while Blue Sky Incentives supplies the certificate and manages redemption."
      >
        <StatsGrid stats={STATS} />
        <ClosingNote>
          An established incentive provider with more than two decades supplying and fulfilling
          promotional incentives for businesses.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="The Real Problem"
        title="Travel Interest Does Not Automatically Become a Membership Conversation."
        subtitle="Travel-minded prospects may respond, postpone, or leave without a reason to return — and each stage of the member journey needs its own next-step value."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          Blue Sky Incentives adds a separate experience alongside the conversation — your club keeps
          explaining its benefits, terms, and value.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="How Blue Sky Incentives Works"
        title="One Membership Moment. One Well-Matched Incentive. A More Memorable Experience."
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
        id="travel-clubs-before-after"
        eyebrow="Before / After the Offer"
        title="Same Discovery Meeting. A Stronger Reason to Attend."
      >
        <MediaFrame
          src={beforeAfterImage}
          alt="Before and after: the same Travel Club membership preview RSVP invitation, now confirmed and paired with a $200 Hotel Savings Card from Blue Sky Incentives"
        />
        <PriceComparison
          before={{
            badge: "Before",
            value: "Travel Club Discovery Invitation",
            points: [
              "The destination creates curiosity about a better way to travel",
              "The meeting asks the household to reserve meaningful time",
              "The real benefits still need a full conversation to land",
            ],
            closing: "The invitation has value, but the next step is easy to postpone.",
          }}
          after={{
            badge: "With Blue Sky Incentives",
            value: "Discovery Meeting + Suggested Experience",
            points: [
              "Add a $200 Hotel Savings Card to the completed discovery meeting",
              "Carry the same offer through confirmation and reminder messages",
              "Keep your club's terms and membership story unchanged",
            ],
            closing: "Same meeting. A more memorable reason to keep the appointment.",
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
        title="Use the Right Experience for the Right Member Moment"
        subtitle="Different inquiry, discovery, membership-decision, and renewal campaigns can use different incentive types and values. Blue Sky Incentives supplies and fulfills the incentives."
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
          <a href="#travel-clubs-before-after">
            <Button variant="secondary">See the Before &amp; After</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Four Ways to Support the Travel Club Member Journey"
        subtitle="Use a distinct experience at each stage rather than repeating one offer everywhere."
      >
        <div className="feature-grid">
          {MEMBER_JOURNEY_STAGES.map((stage) => (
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
            alt="Four ways to use Blue Sky Incentives across the member journey: Attract with $100 Dining or $200 Hotel Savings, Show with Airfare Plus Hotel Stay, Join with a 4-Night Mexico Resort Stay, and Reconnect with a 4-Night Cruise"
          />
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Team"
        title="Build and Distribute Campaigns Across the Membership Journey"
        subtitle="Create separate inquiry, discovery, membership-decision, and renewal campaigns, then put each offer into the channels your team already uses."
      >
        <MediaFrame
          src={campaignFlowImage}
          alt="Campaign flow: Membership Preview, New Member Welcome, and Member Reconnection distributed by Email, SMS, QR code and Landing Page, driving Confirmed Presentations, Welcome Folders and Return Trip Messages — Blue Sky Incentives supplies and fulfills each incentive"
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
              across prospect and member touchpoints.
            </p>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Certificate Supply and Fulfillment</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Your team creates the campaign and owns the relationship. Blue Sky Incentives supplies
              the certificate and manages redemption and fulfillment.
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
        title="Add an Experience Without Replacing the Membership Story"
        subtitle="Keep your club's benefits, terms, and sales conversation central. The incentive is a separate value layer around the next step."
      >
        <MediaFrame
          src={addedValueImage}
          alt="A price-only response tags a Travel Club Membership Guide with a discount sticker; with Blue Sky Incentives, the same membership guide keeps its benefits clear and adds a 4-Night Mexico Resort Stay certificate alongside it instead"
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
              <li>Discounts narrow the conversation to price</li>
              <li>Generic giveaways may not fit the audience</li>
              <li>Travel interest alone may not produce a discovery conversation</li>
            </ul>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Add Value With Blue Sky Incentives</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>Explain real benefits and terms</li>
              <li>Use the incentive for a genuine next step</li>
              <li>Match experiences to each stage of the journey</li>
              <li>Let Blue Sky Incentives fulfill while your club owns the relationship</li>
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
        title="Questions Vacation and Travel Clubs Ask"
        subtitle="Still have a question about how incentives fit your membership marketing?"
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
        title="Turn Travel Interest Into a More Memorable Member Journey."
        subtitle="Strengthen your membership marketing with high-value incentives while keeping your club's value and trust at the center of the relationship."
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
