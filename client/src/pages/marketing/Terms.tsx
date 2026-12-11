import { Hero } from "../../components/marketing/Hero";
import { Section } from "../../components/marketing/Section";
import { usePageTitle } from "../../hooks/usePageTitle";

export function Terms() {
  usePageTitle("Terms & Conditions");
  return (
    <>
      <Hero
        eyebrow="Legal"
        title="Terms &amp; Conditions"
        subtitle="Last updated: December 2026. Please read these terms carefully before using Blue Sky Incentives."
      />

      <Section>
        <div className="legal-content">
          <h2>1. Membership Agreement</h2>
          <p>
            By enrolling in a Blue Sky Incentives membership, you agree to these Terms &amp;
            Conditions. Membership is billed on a recurring basis (monthly or annually, depending
            on the plan you select) and is protected by our 14-day money-back guarantee from the
            date of enrollment. To cancel future billing, contact us at least three business days
            before your next scheduled charge.
          </p>
          <p>
            Certificates and incentives supplied through your membership are for promotional use
            only, as part of a lead-generation, sales, retention, or referral campaign that you
            run. Certificates may not be resold, and each certificate must be redeemed by the
            person it was issued to.
          </p>

          <h2>2. Premium Certificates</h2>
          <p>
            Some incentive types are available as Premium Certificates for an optional per-
            certificate fee, charged to the payment method on file. We'll confirm the details with
            you before any Premium Certificate purchase is finalized. Premium Certificate fees are
            not covered by the 14-day money-back guarantee and are non-refundable once a
            certificate has been issued.
          </p>

          <h2>3. Affiliate &amp; White Label Program</h2>
          <p>
            Agencies, consultants, and resellers participating in our affiliate or white label
            program do so as independent contractors, not as employees or partners of Blue Sky
            Incentives. Participants are responsible for their own tax obligations and compliance
            with applicable law in how they market and resell access to the platform. Program
            participants agree not to misrepresent their relationship with Blue Sky Incentives and
            to keep any confidential program materials private.
          </p>

          <h2>4. General Terms</h2>
          <ul>
            <li>
              All content on this site, including certificate designs, campaign tools, and
              platform features, is the property of Blue Sky Incentives and may not be copied or
              redistributed without permission.
            </li>
            <li>
              By providing your phone number, you consent to receive account-related calls and SMS
              messages from Blue Sky Incentives, including automated messages. Reply STOP at any
              time to opt out of SMS. Message and data rates may apply.
            </li>
            <li>
              Blue Sky Incentives is provided "as is." To the fullest extent permitted by law, we
              disclaim warranties of any kind and are not liable for indirect or consequential
              damages arising from use of the platform or redemption of any incentive.
            </li>
            <li>
              Any dispute arising from these terms will be resolved in the state and federal courts
              located in San Diego County, California, and must be filed within one year of the
              event giving rise to the claim.
            </li>
            <li>
              Marketing materials that reference Blue Sky Incentives by name require our
              pre-approval. Automated outbound messaging must comply with the Telephone Consumer
              Protection Act (TCPA) and the CAN-SPAM Act.
            </li>
          </ul>

          <h2>5. Participating Vendors &amp; Third-Party Sites</h2>
          <p>
            Certificates may reference participating hotel, resort, dining, and travel partners.
            These partners do not endorse Blue Sky Incentives, and their logos and brand names may
            not be used in your own marketing beyond what's included in the certificate itself.
            Links to third-party sites are provided for convenience; we aren't responsible for
            their content or practices.
          </p>

          <h2>6. AI-Assisted Features</h2>
          <p>
            Certain tools in your membership (such as campaign and content suggestions) are powered
            by third-party AI providers. We don't guarantee the accuracy of AI-generated output,
            and you're responsible for reviewing anything you publish or send to customers. Don't
            submit sensitive personal information into AI-assisted tools.
          </p>

          <h2>7. Changes to These Terms</h2>
          <p>
            We may update these Terms &amp; Conditions from time to time. Continued use of Blue Sky
            Incentives after an update constitutes acceptance of the revised terms.
          </p>

          <p className="legal-content__contact">
            Questions about these terms? Contact us at{" "}
            <a href="mailto:support@blueskyincentives.us">support@blueskyincentives.us</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
