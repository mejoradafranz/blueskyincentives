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
import heroChiropractorsImage from "../../assets/hero-chiropractors.jpg";
import beforeAfterImage from "../../assets/chiropractors-before-after.jpg";
import fourWaysImage from "../../assets/chiropractors-four-ways.jpg";
import campaignFlowImage from "../../assets/chiropractors-campaign-flow.jpg";
import addedValueImage from "../../assets/chiropractors-added-value.jpg";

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
    title: "Curious Prospects Never Book",
    description: "Prospects may research the practice and still delay the next step.",
  },
  {
    mark: "02",
    title: "Wellness-Event Registrants Don't Attend",
    description: "Interest in a workshop doesn't always lead to attendance.",
  },
  {
    mark: "03",
    title: "First-Time Visitors Never Hear From the Practice Again",
    description: "Without follow-up, the relationship can end after one visit.",
  },
  {
    mark: "04",
    title: "Former Patients Forget the Practice",
    description: "Past patients may not remember who to call when a need arises.",
  },
];

const PROCESS_STEPS = [
  {
    mark: "1",
    title: "Choose a Relationship Moment",
    description: "Workshop, first-visit invitation, check-in, reactivation, or appreciation.",
    icon: SearchIcon,
  },
  {
    mark: "2",
    title: "Match an Incentive",
    description: "Select an experience suited to the audience and stage.",
    icon: CertificateIcon,
  },
  {
    mark: "3",
    title: "Share the Invitation",
    description: "Use email, SMS, landing links, QR codes, or print.",
    icon: MegaphoneIcon,
  },
  {
    mark: "4",
    title: "Blue Sky Incentives Fulfills the Incentive",
    description: "Blue Sky Incentives manages redemption and fulfillment.",
    icon: CheckIcon,
  },
];

const SUGGESTED_PAIRINGS = [
  { title: "Dining or Hotel Savings Card", description: "Suggested for workshops and community events." },
  { title: "Smart Device Voucher", description: "Suggested for a focused educational campaign." },
  { title: "Hotel Savings or Airfare Plus Hotel", description: "Suggested for a practice welcome or milestone." },
  { title: "Resort Stay", description: "Suggested for educational reconnection, where appropriate." },
  {
    title: "Cruise Certificate",
    description: "Suggested for established-patient appreciation or a private thank-you after a voluntary introduction.",
  },
];

const RELATIONSHIP_STAGES = [
  {
    mark: "01",
    label: "Attract",
    description: "Make workshop invitations more noticeable.",
    pairing: "Dining Certificate or Hotel Savings Card.",
  },
  {
    mark: "02",
    label: "Welcome",
    description: "Add a practice-welcome experience at a first visit or milestone.",
    pairing: "Hotel Savings Card or another entry-stage incentive.",
  },
  {
    mark: "03",
    label: "Reconnect",
    description: "Reopen communication with former patients.",
    pairing: "Airfare Plus Hotel Stay or Resort Stay, where appropriate.",
  },
  {
    mark: "04",
    label: "Appreciate",
    description: "Recognize established patients, or privately thank someone after a voluntary introduction.",
    pairing: "Cruise experience or an unexpected thank-you — never an advance reward offer.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "Where can incentives fit in a chiropractic practice?",
    answer:
      "Educational events, welcome outreach, reactivation, and appropriate appreciation — with care decisions kept separate.",
  },
  {
    question: "Do we have to run a workshop?",
    answer: "No. Workshops are one example among several campaign types.",
  },
  {
    question: "Are these incentives for patients or staff?",
    answer: "They're for prospect and patient marketing, not employee rewards.",
  },
  {
    question: "Can we match different incentives to different moments?",
    answer: "Yes — the pairings are suggestions and can be mixed.",
  },
  {
    question: "What does Blue Sky Incentives handle?",
    answer:
      "Blue Sky Incentives supplies certificates and manages redemption and fulfillment. Your practice manages communication, the relationship, and care.",
  },
  {
    question: "How should our clinic review a campaign?",
    answer:
      "Check the audience, message, timing, incentive, and required disclosures against your practice's policies before launch.",
  },
];

export function Chiropractors() {
  usePageTitle("Incentives for Chiropractors");
  return (
    <>
      <ImageHero
        image={heroChiropractorsImage}
        imageAlt="A chiropractor smiling and handing a patient a promotional vacation certificate for airfare plus hotel stay during a wellness workshop"
        eyebrow="For Chiropractors"
        title="Attract More Patients to Your Chiropractic Practice With Vacation, Dining & Cruise Incentives"
        subtitle="Blue Sky Incentives adds a memorable marketing layer around educational events, first visits, and follow-up — your practice keeps clinical decisions separate. Blue Sky Incentives supplies and fulfills the incentive."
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
        title="An Established Incentive Provider Behind Every Practice Campaign"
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
        title="Interest in Your Practice Can Fade Before a Visit Happens."
        subtitle="Between a curious prospect and a long-term patient sit several moments where interest quietly fades."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          Blue Sky Incentives adds memorable invitation and appreciation moments without changing
          clinical decisions, recommended care, or patient autonomy.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="How Blue Sky Incentives Works"
        title="One Patient-Relationship Moment. One Well-Matched Incentive. A More Memorable Experience."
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
        id="chiropractors-before-after"
        eyebrow="Before / After the Offer"
        title="Same Community Wellness Workshop. A Stronger Reason to Attend."
      >
        <MediaFrame
          src={beforeAfterImage}
          alt="Before and after: the same community wellness workshop registration page, now offering a choice of a $100 Dining Certificate or $200 Hotel Savings Card from Blue Sky Incentives"
        />
        <PriceComparison
          before={{
            badge: "Before",
            value: "Educational Workshop Invitation",
            points: [
              "The topic remains the focus of the invitation",
              "The invite competes with other commitments on their calendar",
              "Registration doesn't guarantee attendance",
            ],
            closing: "Useful education, but little reason to follow through.",
          }}
          after={{
            badge: "With Blue Sky Incentives",
            value: "Workshop + Suggested Engagement Pairing",
            points: [
              "Offer an optional $100 Dining Certificate or $200 Hotel Savings Card",
              "Keep the workshop content and care guidance unchanged",
              "Give the invitation a more memorable finish",
            ],
            closing: "Same education. A stronger reason to attend.",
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
        title="Match the Experience to the Patient-Relationship Moment"
        subtitle="A flexible progression from event engagement to established-patient appreciation. Blue Sky Incentives supplies and fulfills the incentives."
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
          These are examples, not fixed rules. Match incentives to your audience, timing, and your
          own practice policies.
        </DisclaimerNote>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <a href="#chiropractors-before-after">
            <Button variant="secondary">See the Before &amp; After</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Four Ways to Support the Patient Relationship."
        subtitle="Use a distinct experience at each stage, with care decisions kept separate."
      >
        <div className="feature-grid">
          {RELATIONSHIP_STAGES.map((stage) => (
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
            alt="Four ways to use Blue Sky Incentives around the patient relationship: Attract with a $100 Dining Certificate or $200 Hotel Savings Card, Welcome with a Hotel Savings Card, Reconnect with an Airfare + Hotel Stay or 7-Night Resort Stay, and Appreciate with a 4-Night Cruise"
          />
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Practice"
        title="Create, Distribute, and Manage Practice Campaigns Without Adding Front-Desk Work."
        subtitle="Build separate workshop, welcome, and follow-up campaigns, then put each one into the channels your practice already uses."
      >
        <MediaFrame
          src={campaignFlowImage}
          alt="Create, distribute and manage practice incentive campaigns across email, SMS, landing link, QR code, printable PDF and website banner: Wellness Workshop paired with Dining or Hotel Savings, First-Visit Welcome paired with a Hotel Savings Card, and Patient Appreciation paired with Airfare + Hotel — Blue Sky Incentives supplies and fulfills the incentives"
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
              Build separate workshop, welcome, and follow-up campaigns, and share them through
              email, SMS, links, QR codes, and print.
            </p>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Manage and Fulfill</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.6 }}>
              View responses and redemptions while Blue Sky Incentives handles fulfillment.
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
        title="Keep Care Decisions Clinical. Add Thoughtful Appreciation."
        subtitle="Clinical judgment stays independent of the incentive. The incentive is a separate value layer around the next step."
      >
        <MediaFrame
          src={addedValueImage}
          alt="Generic outreach email vs. care plus added value: the same patient visit plan stays clinical, with a Practice Anniversary Wellness Event Airfare + Hotel Stay certificate added as a separate thank-you"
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
              <li>Generic discounts</li>
              <li>Offers that blur the visit's purpose</li>
              <li>Value tied to price alone</li>
            </ul>
          </div>
          <div>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.1rem" }}>Add Value With Blue Sky Incentives</h3>
            <ul style={{ margin: 0, paddingLeft: 20, color: "var(--color-text-muted)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              <li>Keep clinical judgment independent</li>
              <li>Choose an optional incentive</li>
              <li>Avoid diagnosis, treatment, or outcome promises</li>
              <li>Let Blue Sky Incentives handle redemption</li>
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
        title="Questions Chiropractors Ask"
        subtitle="Still have a question about how incentives fit your practice marketing?"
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
        title="Make the Next Practice Invitation More Memorable."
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
