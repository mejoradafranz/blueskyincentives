import { useState, type FormEvent } from "react";
import { Hero } from "../../components/marketing/Hero";
import { usePageTitle } from "../../hooks/usePageTitle";
import { Section } from "../../components/marketing/Section";
import { Button } from "../../components/ui/Button";
import { ApiError } from "../../api/client";
import * as contactApi from "../../api/contact";
import { DateTimePicker } from "../../components/marketing/DateTimePicker";
import "./Contact.css";

export function BookSupportCall() {
  usePageTitle("Book a Support Call");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!selectedDate || !selectedTime) {
      setStatus("error");
      setError("Please pick a date and time for your call.");
      return;
    }
    setStatus("submitting");
    setError(null);
    try {
      const preferredTime = `${selectedDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })} at ${selectedTime}`;
      const message = [`Phone: ${phone}`, `Preferred day/time: ${preferredTime}`, "", details].join(
        "\n"
      );
      await contactApi.submitContact({ name, email, message });
      setStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setSelectedDate(null);
      setSelectedTime(null);
      setDetails("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <Hero
        eyebrow="Client Support"
        title="Book a Support Call"
        subtitle="Tell us when works and what you need help with — our Client Support team will follow up to confirm a time."
      />

      <Section>
        <div className="contact-form-wrap">
          {status === "success" ? (
            <div className="contact-success">
              <h3>Thanks — request received.</h3>
              <p>Our Client Support team will reach out to confirm a time.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="bsc-name">Name</label>
                  <input
                    id="bsc-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="contact-form__field">
                  <label htmlFor="bsc-email">Email</label>
                  <input
                    id="bsc-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="bsc-phone">Phone</label>
                <input
                  id="bsc-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="contact-form__field">
                <label>Pick a Date &amp; Time</label>
                <DateTimePicker
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  onSelectDate={(date) => {
                    setSelectedDate(date);
                    setSelectedTime(null);
                  }}
                  onSelectTime={setSelectedTime}
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="bsc-details">What do you need help with?</label>
                <textarea
                  id="bsc-details"
                  required
                  rows={5}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              {status === "error" && <div className="contact-form__error">{error}</div>}

              <Button type="submit" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Request a Call"}
              </Button>
            </form>
          )}
        </div>
      </Section>
    </>
  );
}
