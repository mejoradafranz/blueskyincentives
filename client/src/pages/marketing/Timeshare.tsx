import { Link } from "react-router-dom";
import { ImageHero } from "../../components/marketing/ImageHero";
import { Section } from "../../components/marketing/Section";
import { usePageTitle } from "../../hooks/usePageTitle";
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
  MediaFrame,
  StackedPoints,
  PriceComparison,
  FaqAccordion,
} from "../../components/marketing/IndustryPageKit";
import { Button } from "../../components/ui/Button";
import heroTimeshareImage from "../../assets/hero-timeshare.jpg";
import beforeAfterOfferImage from "../../assets/timeshare-before-after-offer.png";
import smartDeviceImage from "../../assets/incentives/smart-device-vouchers.jpg";
import diningImage from "../../assets/incentives/dining-certificates.jpg";
import airfareHotelImage from "../../assets/incentives/airfare-hotel-stays.jpg";
import resortImage from "../../assets/incentives/resort-stays.jpg";
import hotelSavingsImage from "../../assets/incentives/hotel-savings.jpg";
import cruiseImage from "../../assets/incentives/cruise-certificates.jpg";
import fourWaysOwnershipJourneyImage from "../../assets/timeshare-four-ways-ownership-journey.png";
import campaignFlowImage from "../../assets/timeshare-campaign-flow.png";
import addedValueImage from "../../assets/timeshare-added-value.png";

const INCENTIVE_GALLERY = [
  { src: smartDeviceImage, alt: "Smart-Device Vouchers" },
  { src: diningImage, alt: "Dining Certificates" },
  { src: airfareHotelImage, alt: "Airfare + Hotel Stays" },
  { src: resortImage, alt: "Resort Stays" },
  { src: hotelSavingsImage, alt: "Hotel Savings" },
  { src: cruiseImage, alt: "Cruise Certificates" },
];

const SUGGESTED_PAIRINGS = [
  { title: "$100 Dining", description: "Suggested for qualified inquiry and initial response." },
  { title: "$200 Hotel Savings", description: "Another approachable option for early tour interest." },
  { title: "Airfare Plus Hotel", description: "Suggested for completing a scheduled preview." },
  { title: "7-Night Resort Stay", description: "Suggested added value around an ownership decision." },
  {
    title: "Cruise Certificate",
    description: "Suggested for a relevant past-guest or owner re-engagement moment.",
  },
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
    title: "You offered the tour gift — then they no-showed",
    description: "Competing resorts and free-gift tours make it easy for prospects to book elsewhere or skip the appointment.",
  },
  {
    mark: "02",
    title: "They want the lowest price before the presentation",
    description: "Price and package comparisons can start before your presentation ever begins.",
  },
  {
    mark: "03",
    title: "You ran the full presentation — then they didn't buy",
    description: "A completed tour doesn't guarantee a closed sale.",
  },
  {
    mark: "04",
    title: "You can't control competing resorts and vacation-club pricing",
    description: "When every offer looks similar, you need another way to stand out.",
  },
  {
    mark: "05",
    title: "You closed the sale — then they never upgraded or referred",
    description: "Closing one sale doesn't guarantee the next upgrade or owner referral.",
  },
];

const OWNER_RELATIONSHIP_STAGES = [
  {
    mark: "01",
    label: "Attract",
    description: "Give a qualified resort prospect a clearer reason to respond and choose a preview date.",
    pairing: "$100 Dining Certificate or $200 Hotel Savings Card.",
  },
  {
    mark: "02",
    label: "Encourage Attendance",
    description: "Carry a meaningful experience through the invitation, confirmation, and completed-preview moment.",
    pairing: "Airfare Plus Hotel Stay Certificate.",
  },
  {
    mark: "03",
    label: "Support the Decision",
    description: "Add perceived value around the ownership experience without turning the presentation into a price cut.",
    pairing: "7-Night Resort Stay Voucher.",
  },
  {
    mark: "04",
    label: "Reconnect",
    description: "Give a past guest or owner a fresh reason to engage with a relevant invitation or appreciation campaign.",
    pairing: "4-Night Cruise Certificate.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "Can I use an incentive with a tour or presentation?",
    answer:
      "Many resorts attach a high-value incentive such as a $100 Dining Certificate to completing a tour or presentation, with no purchase necessary. Review your exact campaign with your compliance and legal requirements before launch.",
  },
  {
    question: "Can I use Blue Sky Incentives with purchased or shared leads?",
    answer:
      "Yes. Blue Sky Incentives can be paired with inquiries from purchased or shared lead sources — the incentive adds a reason to respond and schedule, regardless of where the lead originated.",
  },
  {
    question: "Can I use incentives for closing bonuses?",
    answer:
      "Yes. A higher-perceived-value incentive can support the ownership decision as added value, without functioning as a price discount.",
  },
  {
    question: "Can I use Blue Sky Incentives for upgrade offers?",
    answer:
      "Yes. Upgrade and additional-purchase offers can be paired with a relevant incentive the same way a new-owner presentation can.",
  },
  {
    question: "Can I use incentives for owner referral campaigns?",
    answer:
      "Yes — owner referrals are one of the most common uses. A referral reward gives existing owners a reason to introduce new prospects.",
  },
  {
    question: "Can I use incentives for maintenance-fee renewals?",
    answer:
      "Yes, within your own compliance and contract requirements. An appreciation-style incentive can be paired with a renewal or loyalty touchpoint.",
  },
  {
    question: "Do I pay for every incentive I distribute?",
    answer:
      "Membership pricing covers your incentive distribution. Review your plan for exactly what's included, or speak with a strategist about volume questions.",
  },
  {
    question: "Who handles incentive redemption and fulfillment?",
    answer:
      "Blue Sky Incentives supplies the certificate and manages redemption and fulfillment. Your team owns the tour, the sale, and the owner relationship.",
  },
  {
    question: "Can I automate tour or closing follow-up campaigns?",
    answer:
      "Yes. Incentive delivery can be built into the automated email, SMS, and reminder sequences you already use for tour confirmations and follow-up.",
  },
  {
    question: "Are incentive rules different by state or resort type?",
    answer:
      "Incentive and marketing rules can vary by state and by resort or contract terms. Review your campaign with your compliance and legal requirements before launch.",
  },
];

export function Timeshare() {
  usePageTitle("Incentives for Timeshare & Vacation Ownership");
  return (
    <>
      <ImageHero
        image={heroTimeshareImage}
        imageAlt="A presenter walking prospective owners through a 3D virtual tour and floor plans in a resort sales office"
        eyebrow="For Timeshare & Vacation Ownership Operators"
        title="Turn More Prospects Into Tours. More Tours Into Owners."
        subtitle="Use high-perceived-value incentives to generate qualified interest, increase completed presentation attendance, strengthen the ownership offer, and activate your existing owner base. Blue Sky Incentives supplies and fulfills the incentive — your sales floor stays focused on the tour."
        actions={
          <>
            <Link to="/contact">
              <Button>Start Risk-Free</Button>
            </Link>
            <Link to="/demo">
              <Button variant="secondary">Watch Demo</Button>
            </Link>
          </>
        }
      />

      <Section
        tone="subtle"
        eyebrow="Trusted Track Record"
        title="Two Decades of Incentive Fulfillment Behind Every Offer You Present"
        subtitle="You present the offer while Blue Sky Incentives supplies and fulfills the incentive."
      >
        <StatsGrid stats={STATS} />
        <ClosingNote>
          An established incentive provider with more than two decades supplying and fulfilling
          promotional incentives for businesses.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="Where the Revenue Leaks"
        title="More Leads Don't Matter If the Tour Never Happens."
        subtitle="Marketing is measured in names. The business is paid on completed presentations and closed ownership. Between those two numbers sit four separate places where money quietly disappears every single day."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          The problem isn't simply generating more tours. It's getting the prospect to sit through
          the presentation, buy today, and stay an engaged owner.
        </ClosingNote>
      </Section>

      <Section
        id="timeshare-before-after"
        eyebrow="Before / After the Offer"
        title="Same Resort Preview. A Clearer Reason to Attend."
      >
        <MediaFrame
          src={beforeAfterOfferImage}
          alt="Before and after: the same resort preview invitation, now confirmed and paired with a $200 Hotel Savings Card from Blue Sky Incentives"
        />
        <PriceComparison
          before={{
            badge: "Before",
            value: "Resort Preview Invitation",
            points: [
              "The destination creates initial curiosity",
              "The household is asked to reserve meaningful time",
              "Another reminder may not be enough to protect attendance",
            ],
            closing: "The preview has value, but the next step is easy to postpone.",
          }}
          after={{
            badge: "With Blue Sky Incentives",
            value: "Preview Invitation + Matched Experience",
            points: [
              "Add a $200 Hotel Savings Card to the completed-preview moment",
              "Carry the same offer through confirmation and reminder messages",
              "Keep the ownership presentation and resort experience unchanged",
            ],
            closing: "Same preview. A more memorable reason to keep the appointment.",
          }}
        />
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Speak With an Incentive Strategist</Button>
          </Link>
        </div>
      </Section>

      <Section
        tone="subtle"
        eyebrow="Incentives"
        title="Use the Right Incentive for the Right Prospect Conversation"
        subtitle="Different tour, closing, upgrade and referral campaigns can use different incentive types and values. Blue Sky Incentives supplies and fulfills the incentives."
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
          <a href="#timeshare-before-after">
            <Button variant="secondary">See the Before &amp; After</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Use Incentives Across Every Stage of the Owner Relationship."
        subtitle="Use a distinct experience at each stage rather than repeating one offer everywhere."
      >
        <div className="feature-grid">
          {OWNER_RELATIONSHIP_STAGES.map((stage) => (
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
            src={fourWaysOwnershipJourneyImage}
            alt="Four ways to use incentives across the ownership journey: Attract with a dining or hotel savings certificate, Show with an airfare plus hotel stay certificate, Welcome with a 7-night resort stay, and Reconnect with a 4-night cruise"
          />
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Team"
        title="Build and Distribute Distinct Campaigns for Every Preview Stage"
        subtitle="Create separate inquiry, attendance, ownership, and re-engagement campaigns, then put each offer into the channels your resort team already uses."
      >
        <MediaFrame
          src={campaignFlowImage}
          alt="Operator creates campaign, distributes it by email, SMS, QR code and landing page, and drives results: tour bookings paired with a $200 Hotel Savings Card, completed presentations paired with Airfare + Hotel Stay, and owner appreciation paired with a 4-Night Cruise Certificate"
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
              across prospect and owner touchpoints.
            </p>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Certificate Supply and Fulfillment</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              Your team creates the campaign and leads the relationship. Blue Sky Incentives
              supplies the certificate and manages redemption and fulfillment.
            </p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Speak With an Incentive Strategist</Button>
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Added Value"
        title="Strengthen the Experience Without Discounting Ownership"
        subtitle="Keep the resort, usage experience, ownership details, and sales conversation central. The incentive is a separate value layer around the next step."
      >
        <MediaFrame
          src={addedValueImage}
          alt="A price-only response pairs a resort ownership proposal with a discount tag; with Blue Sky Incentives, the same ownership proposal keeps its terms clear and adds a 7-Night Resort Stay certificate alongside it instead"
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
              <li>Price concessions distract from the ownership conversation</li>
              <li>Generic giveaways can feel disconnected from the experience</li>
              <li>One repeated offer doesn't fit every stage</li>
            </ul>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Add Value With Blue Sky Incentives</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>Keeps the ownership product central</li>
              <li>Matches the incentive to real moments in the journey</li>
              <li>Scales the offer as commitment grows</li>
              <li>Separates fulfillment from relationship ownership</li>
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
        title="Questions Timeshare & Vacation Ownership Teams Ask"
        subtitle="Still have a question about how incentives fit your tour and sales marketing?"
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
        title="Get More Prospects Through the Presentation — Then Give Them a Reason to Buy."
        subtitle="Strengthen your tour and referral marketing with high-value incentives while keeping your resort experience and trust at the center of the relationship."
      >
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Speak With an Incentive Strategist</Button>
          </Link>
        </div>
        <GuaranteeNote>Risk-Free 14-Day Money-Back Guarantee</GuaranteeNote>
      </Section>
    </>
  );
}
