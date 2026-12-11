import { Link } from "react-router-dom";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { ChatIcon } from "./DistributionIcons";
import { HeadsetIcon } from "./HeadsetIcon";
import { PhoneIcon } from "./PhoneIcon";
import { CalendarIcon } from "./JourneyIcons";
import "./HelpOptionsModal.css";

const PHONE = "+16198154181";
const PHONE_DISPLAY = "1-619-815-4181";

export function HelpOptionsModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="How Can We Help?" onClose={onClose} maxWidth={720} className="modal--compact">
      <p className="help-options-modal__subtitle">Choose the option that best matches what you need.</p>

      <div className="help-options-modal__grid">
        <div className="help-options-modal__card">
          <div className="help-options-modal__icon">
            <ChatIcon />
          </div>
          <h3 className="help-options-modal__title">Speak to a Strategist</h3>
          <p className="help-options-modal__text">
            Not yet a Blue Sky Incentives customer? Speak with an Incentive Strategist about
            incentives, pricing, setup, implementation, or how Blue Sky Incentives could work for
            your business.
          </p>
          <a href={`tel:${PHONE}`} className="help-options-modal__phone" onClick={onClose}>
            {PHONE_DISPLAY}
          </a>
          <a href={`tel:${PHONE}`} onClick={onClose}>
            <Button style={{ width: "100%" }}>
              <PhoneIcon /> Call an Incentive Strategist
            </Button>
          </a>
          <Link to="/contact" onClick={onClose}>
            <Button variant="secondary" style={{ width: "100%" }}>
              <CalendarIcon /> Book a One-on-One Call
            </Button>
          </Link>
        </div>

        <div className="help-options-modal__card">
          <div className="help-options-modal__icon">
            <HeadsetIcon />
          </div>
          <h3 className="help-options-modal__title">Call Client Support</h3>
          <p className="help-options-modal__text">
            Already a Blue Sky Incentives member or previous customer? Contact Client Support for
            help with your account, certificates, platform access, or membership.
          </p>
          <a href={`tel:${PHONE}`} className="help-options-modal__phone" onClick={onClose}>
            {PHONE_DISPLAY}
          </a>
          <a href={`tel:${PHONE}`} onClick={onClose}>
            <Button style={{ width: "100%" }}>
              <PhoneIcon /> Call Client Support
            </Button>
          </a>
          <Link to="/book-support-call" onClick={onClose}>
            <Button variant="secondary" style={{ width: "100%" }}>
              <CalendarIcon /> Book Support Call
            </Button>
          </Link>
        </div>
      </div>
    </Modal>
  );
}
