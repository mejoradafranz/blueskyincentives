import { useState } from "react";
import { Link } from "react-router-dom";
import { Section } from "./Section";
import { FeatureCard } from "./FeatureCard";
import { Button } from "../ui/Button";
import { FEATURED_INDUSTRIES } from "../../data/industries";
import "./IndustryPlaybooks.css";

export function IndustryPlaybooks() {
  const [activeSlug, setActiveSlug] = useState(FEATURED_INDUSTRIES[0].slug);
  const active = FEATURED_INDUSTRIES.find((i) => i.slug === activeSlug) ?? FEATURED_INDUSTRIES[0];

  return (
    <Section
      tone="dark"
      eyebrow="Industry Playbooks"
      title="See How Blue Sky Incentives Can Work in Your Industry"
      subtitle="Short, industry-specific examples of high-value incentives in action."
    >
      <div className="industry-playbooks__tabs">
        {FEATURED_INDUSTRIES.map((industry) => (
          <button
            key={industry.slug}
            className={`industry-playbooks__tab ${
              industry.slug === activeSlug ? "industry-playbooks__tab--active" : ""
            }`}
            onClick={() => setActiveSlug(industry.slug)}
          >
            {industry.navLabel}
          </button>
        ))}
      </div>

      <div className="industry-playbooks__panel" key={active.slug}>
        <h3 className="industry-playbooks__panel-title">{active.title}</h3>
        <p className="industry-playbooks__panel-subtitle">{active.subtitle}</p>

        <div className="feature-grid">
          {active.useCases.map((u) => (
            <FeatureCard key={u.title} {...u} />
          ))}
        </div>

        <div className="industry-playbooks__panel-cta">
          <Link to={`/industries/${active.slug}`} className="industry-playbooks__link">
            View the full {active.navLabel} playbook →
          </Link>
        </div>
      </div>

      <div className="industry-playbooks__fallback">
        <h3 className="industry-playbooks__fallback-title">Don't See Your Exact Industry?</h3>
        <p className="industry-playbooks__fallback-text">
          Blue Sky Incentives adapts to almost any business. Speak with an Incentive
          Strategist about how it could fit your marketing.
        </p>
        <div className="industry-playbooks__fallback-actions">
          <a href="tel:+16198154181">
            <Button>Call an Incentive Strategist</Button>
          </a>
          <Link to="/contact">
            <Button variant="secondary">Book a One-on-One Call</Button>
          </Link>
        </div>
      </div>
    </Section>
  );
}
