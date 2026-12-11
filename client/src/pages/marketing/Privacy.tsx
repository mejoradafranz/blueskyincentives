import { Hero } from "../../components/marketing/Hero";
import { Section } from "../../components/marketing/Section";
import { usePageTitle } from "../../hooks/usePageTitle";

export function Privacy() {
  usePageTitle("Privacy Policy");
  return (
    <>
      <Hero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="Last updated: December 2026. This policy explains what information we collect and how we use it."
      />

      <Section>
        <div className="legal-content">
          <h2>1. Information We Collect, Use, and Share</h2>
          <p>
            We collect the information you provide directly to us, such as when you fill out a
            form, register for a membership, or contact our team. We don't sell or rent your
            personal information. We share it only as needed to fulfill your request — for
            example, with the partners who supply and fulfill a certificate you've ordered.
          </p>
          <p>
            By submitting your contact information, you agree that we may reach out by email,
            phone, or text message, including automated messages, about your account or inquiry.
            You can opt out of text messages at any time by replying STOP, or request removal from
            our contact lists by emailing us.
          </p>

          <h2>2. Types of Data We Collect</h2>
          <p>
            In addition to information you submit directly, our site may use standard web tracking
            technologies — such as IP addresses, cookies, and tracking pixels — to understand site
            usage and support advertising.
          </p>

          <h2>3. Advertising Opt-Out</h2>
          <p>
            You can opt out of marketing emails using the unsubscribe link in any message, and out
            of marketing texts by replying STOP. You can also manage ad personalization through
            industry tools like the Digital Advertising Alliance's{" "}
            <span>AdChoices</span> program or the Network Advertising Initiative. Opting out stops
            personalized ads but doesn't stop advertising altogether.
          </p>

          <h2>4. SMS Data</h2>
          <p>
            Phone numbers and SMS opt-in information are not shared with third parties for their
            own marketing purposes. We may share this data with the messaging and service
            providers we use to operate the platform, or when required by law.
          </p>

          <h2>5. Your Access and Control</h2>
          <p>
            You can request access to, correction of, or deletion of your personal information by
            contacting us at{" "}
            <a href="mailto:support@blueskyincentives.us">support@blueskyincentives.us</a>.
          </p>

          <h2>6. Security</h2>
          <p>
            We use reasonable administrative and technical safeguards — including encryption for
            sensitive information and limited employee access — to protect the data we store. No
            method of transmission or storage is completely secure, and we can't guarantee absolute
            security.
          </p>

          <h2>7. Registration, Orders &amp; Cookies</h2>
          <p>
            When you register for a membership or place an order, we collect the information
            needed to set up your account and fulfill the order, including information passed to
            payment processors and fulfillment partners. Our site uses cookies to keep you signed
            in and to remember your preferences.
          </p>

          <h2>8. Third-Party Pixels and Cookies</h2>
          <p>
            Advertising and analytics partners may place their own pixels or cookies through our
            site and combine that data with other information they hold. You can manage these
            preferences through the Digital Advertising Alliance or Network Advertising Initiative
            opt-out tools.
          </p>

          <h2>9. Links to Other Sites</h2>
          <p>
            Our site may link to third-party sites, including partner hotels, resorts, and
            vendors. We aren't responsible for the privacy practices or content of those sites.
          </p>

          <h2>10. AI-Assisted Features</h2>
          <p>
            Some tools in your membership use third-party AI providers to help generate campaign
            and content suggestions. Information you submit to these tools may be processed by
            those providers to generate a response. Don't submit sensitive personal information
            into AI-assisted tools.
          </p>

          <h2>11. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or believe we haven't followed it,
            contact us at{" "}
            <a href="mailto:support@blueskyincentives.us">support@blueskyincentives.us</a>.
          </p>
        </div>
      </Section>
    </>
  );
}
