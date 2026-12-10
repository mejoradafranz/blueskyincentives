import { Link } from "react-router-dom";
import { ImageHero } from "../../components/marketing/ImageHero";
import { Section } from "../../components/marketing/Section";
import { FeatureCard } from "../../components/marketing/FeatureCard";
import { PricingPlans } from "../../components/marketing/PricingPlans";
import { PlanInclusions } from "../../components/marketing/PlanInclusions";
import { usePageTitle } from "../../hooks/usePageTitle";
import { MoneyBackGuarantee } from "../../components/marketing/MoneyBackGuarantee";
import {
  StatsGrid,
  ClosingNote,
  GuaranteeNote,
  VideoPlaceholder,
  MediaFrame,
  Gallery,
  StackedPoints,
  ChecklistTwoColumn,
  FaqAccordion,
} from "../../components/marketing/IndustryPageKit";
import { Button } from "../../components/ui/Button";
import heroTaxAccountantsImage from "../../assets/hero-tax-accountants.jpg";
import engagementOfferImage from "../../assets/tax-engagement-offer.jpg";
import fourWaysImage from "../../assets/tax-4-ways.jpg";
import lifetimeValueImage from "../../assets/tax-lifetime-value.jpg";
import toolsOverviewImage from "../../assets/tax-tools-overview.jpg";
import smartDeviceImage from "../../assets/incentives/smart-device-vouchers.jpg";
import diningImage from "../../assets/incentives/dining-certificates.jpg";
import airfareHotelImage from "../../assets/incentives/airfare-hotel-stays.jpg";
import resortImage from "../../assets/incentives/resort-stays.jpg";
import hotelSavingsImage from "../../assets/incentives/hotel-savings.jpg";
import cruiseImage from "../../assets/incentives/cruise-certificates.jpg";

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
    title: "You quoted the engagement — then they went with DIY software",
    description: "Low-cost online tax tools make it easy for prospects to skip hiring a preparer altogether.",
  },
  {
    mark: "02",
    title: "They want the lowest fee before the relationship",
    description: "Fee-shopping can start the conversation before your expertise ever comes up.",
  },
  {
    mark: "03",
    title: "You handled the consultation — then they went quiet",
    description: "A free consultation doesn't guarantee a signed engagement letter.",
  },
  {
    mark: "04",
    title: "You can't control the complexity of the tax code",
    description: "When every firm files the same forms, you need another way to stand out.",
  },
  {
    mark: "05",
    title: "You filed their return — then they went elsewhere next year",
    description: "Filing one return doesn't guarantee next year's engagement or a referral.",
  },
];

const HOW_IT_WORKS = [
  {
    mark: "01",
    title: "Run your existing firm marketing",
    description: "Website contact forms, Google and social ads, CRM email and SMS, community events and referral campaigns.",
  },
  {
    mark: "02",
    title: "Add a high-value incentive",
    description: "Attach it to a meaningful action such as scheduling a consultation, completing a return, or signing an engagement letter.",
  },
  {
    mark: "03",
    title: "Blue Sky Incentives supplies and fulfills the incentive",
    description:
      "We supply the incentives, manage redemption, and give you tools to distribute them by email, SMS, QR code, landing page and more.",
  },
  {
    mark: "04",
    title: "Give clients another reason to respond",
    description: "Your expertise and accuracy remain the core value — the incentive just strengthens the offer.",
  },
];

const RETENTION_WAYS = [
  {
    mark: "1",
    title: "Filing-Day Thank-You Gifts",
    description: "Use a high-value incentive as a memorable thank-you clients actually redeem.",
  },
  {
    mark: "2",
    title: "Referral Rewards",
    description: "Turn client referrals into a rewarded, trackable behavior.",
  },
  {
    mark: "3",
    title: "Off-Season Follow-Up",
    description: "Give clients a reason to stay engaged with planning and advisory services year-round.",
  },
  {
    mark: "4",
    title: "Client Anniversaries",
    description: "Stay in front of clients between tax seasons.",
  },
  {
    mark: "5",
    title: "Reactivation",
    description: "Reconnect with former or inactive clients when appropriate.",
  },
];

const FAQS: { question: string; answer: string | null }[] = [
  {
    question: "Can I use an incentive with a free consultation?",
    answer:
      "Yes — many firms attach a $100 Dining Certificate to a completed consultation or document drop-off, no purchase necessary. Confirm your campaign with compliance and licensing first.",
  },
  { question: "Can I use Blue Sky Incentives with purchased or shared leads?", answer: null },
  { question: "Can I use incentives during busy season?", answer: null },
  { question: "Can I use Blue Sky Incentives for client appreciation?", answer: null },
  { question: "Can I use incentives for referral campaigns?", answer: null },
  { question: "Can I use incentives for off-season advisory outreach?", answer: null },
  { question: "Do I pay for every incentive I distribute?", answer: null },
  { question: "Who handles incentive redemption and fulfillment?", answer: null },
  { question: "Can I automate consultation or follow-up campaigns?", answer: null },
  {
    question: "Are incentive rules different by state or licensing board?",
    answer:
      "Yes. Rules can vary by state and licensing board — review your campaign with compliance and legal before launch.",
  },
];

export function TaxAccountants() {
  usePageTitle("Incentives for Tax & Accounting Firms");
  return (
    <>
      <ImageHero
        image={heroTaxAccountantsImage}
        imageAlt="A tax accountant reviewing a certificate of tax compliance with clients in an office"
        eyebrow="For Tax & Accounting Firms"
        title="Give Clients Another Reason to File With You."
        subtitle="High-value incentives that make your tax season marketing stand out and win more referrals and year-round retention."
        actions={
          <>
            <Link to="/contact">
              <Button>Start Risk-Free</Button>
            </Link>
            <Link to="/demo">
              <Button variant="secondary">Watch Instant Demo</Button>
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
          An established incentive provider with more than two decades fulfilling promotional
          incentives for businesses.
        </ClosingNote>
      </Section>

      <Section
        eyebrow="The Real Problem"
        title="Clients Compare Firms Before Tax Season Even Starts."
        subtitle="DIY software, online tax services and competing firms make it easy for clients to shop around. Winning new clients — and keeping them — takes more than being available during busy season."
      >
        <StackedPoints items={PROBLEM_POINTS} />
        <ClosingNote>
          The problem isn't generating more leads. It's getting the client to choose your firm —
          and come back next season.
        </ClosingNote>
      </Section>

      <Section
        tone="subtle"
        eyebrow="How Blue Sky Incentives Works"
        title="One Tax Season Campaign. One Added-Value Incentive. A Stronger Reason to Respond."
      >
        <div className="feature-grid">
          {HOW_IT_WORKS.map((s) => (
            <FeatureCard key={s.title} {...s} />
          ))}
        </div>
      </Section>

      <Section
        id="tax-accounting-video"
        eyebrow="Tax & Accounting Video"
        title="See How Tax & Accounting Firms Can Use Blue Sky Incentives"
        subtitle="See how firms use incentives for consultations, busy season and referrals."
      >
        <VideoPlaceholder />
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
        eyebrow="Why the Engagement Offer Matters"
        title="Same Return. A Stronger Reason to File With You."
        subtitle={
          <>
            Every firm can say &ldquo;We&rsquo;ll maximize your refund.&rdquo; An incentive makes
            that offer harder to ignore.
          </>
        }
      >
        <MediaFrame
          src={engagementOfferImage}
          alt="Before and after: a generic schedule-a-consultation form versus one offering a $100 dining certificate and $100 hotel savings card"
        />
        <div style={{ display: "flex", justifyContent: "center", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Blue Sky Incentives Tools for Your Firm"
        title="Create, Distribute and Manage Incentive Campaigns Without Adding Work to Your Practice"
        subtitle="Your membership includes the delivery methods and campaign support your firm needs to put an incentive in front of the right prospect at the right moment."
      >
        <MediaFrame
          src={toolsOverviewImage}
          alt="Blue Sky Incentives delivery tools: email, SMS/text, landing page links, QR codes, printable PDF certificates, and website banners, sticky bars and pop-ups, plus AI marketing consultant, AI social content creator and Ask AI campaign support"
        />
      </Section>

      <Section
        tone="subtle"
        eyebrow="Incentives"
        title="Use the Right Incentive for the Right Client Conversation"
        subtitle="Different campaigns call for different incentive types and values. We supply and fulfill them all."
      >
        <Gallery items={INCENTIVE_GALLERY} />
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <a href="#tax-accounting-video">
            <Button variant="secondary">Watch the Tax & Accounting Video</Button>
          </a>
        </div>
      </Section>

      <Section
        eyebrow="4 Ways to Use Blue Sky Incentives"
        title="Use Incentives Across Every Stage of the Client Relationship."
        subtitle="Use incentives to generate leads, win new clients, improve retention and create referrals — not just get through busy season."
      >
        <MediaFrame
          src={fourWaysImage}
          alt="Four ways to use Blue Sky Incentives across the client relationship: generate more leads, win more new clients, increase repeat business, and generate more referrals"
        />
      </Section>

      <Section
        tone="subtle"
        eyebrow="Client Lifetime Value"
        title="Don't Stop at One Return. Grow the Relationship."
        subtitle="The first filing can grow into a long-term relationship built on year-round advisory work and referrals."
      >
        <MediaFrame
          src={lifetimeValueImage}
          alt="Add value without discounting your professional fees: a standard tax consultation fee discounted from $500 to $399 versus the same $500 fee paired with a $100 dining certificate and $100 hotel savings card"
        />
      </Section>

      <Section
        title="Winning the Client Once Doesn't Mean They Return Next Season."
        subtitle="It's easy to be forgotten once the deadline passes. Give clients reasons to stay connected before next tax season."
      >
        <div className="feature-grid">
          {RETENTION_WAYS.map((r) => (
            <FeatureCard key={r.title} {...r} />
          ))}
        </div>
      </Section>

      <Section
        tone="subtle"
        eyebrow="Blue Sky Incentives Tools for Your Firm"
        title="Promote and Deliver Incentives Through the Marketing You Already Use"
        subtitle="Your membership includes everything you need to put an incentive in front of the right person at the right moment."
      >
        <ChecklistTwoColumn
          columns={[
            {
              heading: "Distribution Built In",
              items: [
                "Email incentives to prospective and current client lists from your own business address",
                "SMS/text delivery for fast follow-up after a consultation request",
                "Branded landing page links for consultation and document-drop-off sign-ups",
                "QR codes for office signage, mailers and community events",
                "Printable PDF certificates to hand out in the office or include with completed returns",
                "Website banners, sticky bars and pop-ups on your contact pages",
                "Zapier and API connections to your firm's CRM and lead sources",
              ],
            },
            {
              heading: "Campaign Support",
              items: [
                {
                  label: "AI Marketing Consultant",
                  description: "busy season campaigns, off-season outreach, and reactivation ideas",
                },
                {
                  label: "AI Social Content Creator",
                  description: "local firm content with your incentive offers already integrated",
                },
                { label: "Ask AI", description: "built-in guidance and recommendations inside your dashboard" },
              ],
              note: "You control the messaging. The tools just make it faster to produce and distribute.",
            },
          ]}
        />
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 40 }}>
          <Link to="/contact">
            <Button>Start Risk-Free</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary">Speak With an Incentive Strategist</Button>
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Social Proof"
        title="Hear It From Blue Sky Incentives Members"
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
        title="Questions Tax & Accounting Firms Ask"
        subtitle="Still have a question about how incentives fit your busy season and referral marketing?"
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
        title="Give Clients Another Reason to File With You."
        subtitle="Strengthen your busy season marketing with high-value incentives — without losing the trust at the center of the relationship."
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
