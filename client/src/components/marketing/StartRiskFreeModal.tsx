import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { INDUSTRIES } from "../../data/industries";
import "./StartRiskFreeModal.css";

export function StartRiskFreeModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmBusiness, setConfirmBusiness] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords don't match. Please re-enter them.");
      return;
    }
    if (!confirmBusiness) {
      setError("Please confirm the checkbox below before continuing.");
      return;
    }

    setError(null);
    onClose();
    navigate("/contact");
  }

  return (
    <Modal
      title="Tell Us About Your Business"
      onClose={onClose}
      maxWidth={560}
      className="modal--compact"
    >
      <div className="start-risk-free-modal">
        <p className="start-risk-free-modal__subtitle">
          Blue Sky Incentives accounts are designed for businesses using incentives for marketing
          and promotional campaigns.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="start-risk-free-modal__row">
            <div className="form-field">
              <label htmlFor="srf-first-name">First Name</label>
              <input
                id="srf-first-name"
                required
                placeholder="John"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="srf-last-name">Last Name</label>
              <input
                id="srf-last-name"
                required
                placeholder="Smith"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
          </div>

          <div className="start-risk-free-modal__row">
            <div className="form-field">
              <label htmlFor="srf-business-name">Business Name</label>
              <input
                id="srf-business-name"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="srf-industry">Industry</label>
              <select
                id="srf-industry"
                required
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
              >
                <option value="" disabled>
                  e.g. Real Estate, Dental, Fitness
                </option>
                {INDUSTRIES.map((i) => (
                  <option key={i.slug} value={i.navLabel}>
                    {i.navLabel}
                  </option>
                ))}
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="start-risk-free-modal__row">
            <div className="form-field">
              <label htmlFor="srf-email">Email Address</label>
              <input
                id="srf-email"
                type="email"
                required
                placeholder="you@yourbusiness.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="srf-phone">Mobile Phone</label>
              <input
                id="srf-phone"
                type="tel"
                required
                placeholder="(555) 123-4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="srf-username">Username</label>
            <input
              id="srf-username"
              required
              placeholder="yourbusiness"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="start-risk-free-modal__row">
            <div className="form-field">
              <label htmlFor="srf-password">Password</label>
              <input
                id="srf-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="srf-confirm-password">Confirm Password</label>
              <input
                id="srf-confirm-password"
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <label className="start-risk-free-modal__checkbox">
            <input
              type="checkbox"
              checked={confirmBusiness}
              onChange={(e) => setConfirmBusiness(e.target.checked)}
            />
            I confirm I am registering on behalf of a business and that I am not a robot.
          </label>

          {error && <div className="form-error">{error}</div>}

          <Button type="submit" style={{ width: "100%" }}>
            Continue
          </Button>

          <p className="start-risk-free-modal__guarantee">
            Protected by our 14-day money-back guarantee
          </p>

          <p className="start-risk-free-modal__legal">
            By continuing you agree to our <Link to="/terms" onClick={onClose}>Terms</Link> and{" "}
            <Link to="/privacy" onClick={onClose}>Privacy Policy</Link>, and consent to
            account-related messages at the number provided. Message and data rates may apply.
          </p>
        </form>
      </div>
    </Modal>
  );
}
