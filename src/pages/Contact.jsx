
import "./Contact.css";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const EMAIL = "beparwahraahii@gmail.com";
const PHONE = "+91 92191 47191";

const WHATSAPP =
  "https://wa.me/919219147191?text=Hi%20Beparwah%20Raahi%2C%20I%20want%20to%20know%20about%20your%20trips.";

const INSTAGRAM =
  "https://www.instagram.com/beparwahraahii?knvt=MzFlazZ1cmdpbGhq";

// EmailJS credentials
const SERVICE_ID = "service_blw57la";
const ADMIN_TEMPLATE_ID = "template_sezljze";
const CONFIRMATION_TEMPLATE_ID = "template_v2tztd1";
const PUBLIC_KEY = "RMa_QlhO_eiptcvfd";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    const form = e.currentTarget;

    setLoading(true);
    setStatus("");
    setStatusMessage("");

    const formData = new FormData(form);

    const templateParams = {
      name: formData.get("name"),
      email: formData.get("email"),
      topic: formData.get("topic"),
      message: formData.get("message"),
      to_email: formData.get("email"),
    };

    let currentStep = "Admin enquiry email";

    try {
      // STEP 1: Send enquiry to BEPARWAH RAAHI
      const adminResponse = await emailjs.send(
        SERVICE_ID,
        ADMIN_TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      console.log("Admin email sent successfully:", adminResponse);

      // STEP 2: Send confirmation email to customer
      currentStep = "Customer confirmation email";

      const customerResponse = await emailjs.send(
        SERVICE_ID,
        CONFIRMATION_TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      console.log(
        "Customer confirmation sent successfully:",
        customerResponse
      );

      setStatus("success");
      setStatusMessage(
        "Thank you! Your enquiry has been sent successfully. Please check your email for confirmation."
      );

      form.reset();

    } catch (error) {
      console.error("EmailJS failed at:", currentStep);
      console.error("EmailJS Error Status:", error?.status);
      console.error("EmailJS Error Text:", error?.text);
      console.error("EmailJS Error Message:", error?.message);
      console.error("Full EmailJS Error:", error);

      setStatus("error");
      setStatusMessage(
        currentStep === "Customer confirmation email"
          ? "Your enquiry may have reached us, but the confirmation email could not be sent. Please contact us on WhatsApp if needed."
          : "We couldn't send your enquiry. Please try again or contact us through WhatsApp."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-container contact-hero-content">
          <span className="contact-eyebrow">
            LET'S START A CONVERSATION
          </span>

          <h1>
            YOUR NEXT
            <br />
            ADVENTURE
            <br />
            <span>STARTS HERE.</span>
          </h1>

          <p>
            Have a question, a destination in mind, or just want to say hello?
            We would love to hear from you.
          </p>

          <a href="#contact-form" className="contact-hero-btn">
            GET IN TOUCH <span>↗</span>
          </a>
        </div>

        <div className="contact-hero-bottom">
          <span>TRAVEL FREELY.</span>
          <span>EXPLORE FEARLESSLY.</span>
        </div>
      </section>

      {/* QUICK CONTACT */}
      <section className="contact-container contact-quick-section">

        <div className="contact-section-heading">
          <span>REACH OUT</span>
          <h2>
            WE'RE JUST
            <br />
            <span>A MESSAGE AWAY.</span>
          </h2>
        </div>

        <div className="contact-quick-grid">

          {/* WHATSAPP */}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-quick-card"
          >
            <span className="contact-card-number"></span>
            <div className="contact-card-icon whatsapp">
  <FaWhatsapp aria-hidden="true" />
</div>
            <h3>WHATSAPP</h3>
            <p>Have a quick question? Let's chat.</p>
            <span className="contact-card-link">
              CHAT WITH US ↗
            </span>
          </a>

          {/* PHONE */}
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="contact-quick-card"
          >
            <span className="contact-card-number"></span>
            <div className="contact-card-icon">
  <FaPhoneAlt aria-hidden="true" />
</div>
            <h3>GIVE US A CALL</h3>
            <p>Sometimes a conversation is better.</p>
            <span className="contact-card-link">
              {PHONE}
            </span>
          </a>

          {/* EMAIL */}
          <a
           href="mailto:beparwahraahi@gmail.com"
            className="contact-quick-card"
          >
            <span className="contact-card-number"></span>
            <div className="contact-card-icon">
  <FaEnvelope aria-hidden="true" />
</div>
            <h3>EMAIL US</h3>
            <p>Send us your questions and ideas.</p>
            <span className="contact-card-link">
              SEND AN EMAIL ↗
            </span>
          </a>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section" id="contact-form">
        <div className="contact-container contact-form-layout">

          {/* LEFT INFORMATION */}
          <div className="contact-form-info">

            <span className="contact-eyebrow contact-red">
              DROP US A MESSAGE
            </span>

            <h2>
              GOT A
              <br />
              <span>TRAVEL</span>
              <br />
              QUESTION?
            </h2>

            <p>
              Tell us what's on your mind. Whether you're planning your first
              trip with us or looking for your next adventure, our team is
              happy to help.
            </p>

            {/* TRAVEL ORBIT ANIMATION */}
            <div className="contact-form-note">

              <div className="travel-orbit">
                <div className="orbit orbit-one"></div>
                <div className="orbit orbit-two"></div>

                <div className="orbit-dot dot-one"></div>
                <div className="orbit-dot dot-two"></div>
                <div className="orbit-dot dot-three"></div>

                <div className="compass-core">
                  <span className="compass-n">N</span>

                  <div className="compass-needle">
                    <span className="needle-top"></span>
                    <span className="needle-bottom"></span>
                  </div>

                  <span className="compass-center"></span>
                </div>
              </div>

              <div className="contact-note-text">
                <strong>STRANGERS TODAY.</strong>
                <p>STORIES FOREVER.</p>
              </div>

            </div>
          </div>

          {/* RIGHT CONTACT FORM */}
          <form className="contact-form" onSubmit={handleSubmit}>

            <h3>LET'S TALK ABOUT YOUR NEXT JOURNEY.</h3>

            <div className="contact-input-grid">

              <div className="contact-field">
                <label htmlFor="contact-name">YOUR NAME *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">EMAIL ADDRESS *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="contact-field contact-full">
                <label htmlFor="contact-topic">WHAT'S THIS ABOUT? *</label>
                <select
                  id="contact-topic"
                  name="topic"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select an enquiry
                  </option>
                  <option value="Trip booking">Trip booking</option>
                  <option value="Group or custom trip">
                    Group or custom trip
                  </option>
                  <option value="Joining the community">
                    Joining the community
                  </option>
                  <option value="Travel partnership">
                    Travel partnership
                  </option>
                  <option value="Something else">Something else</option>
                </select>
              </div>

              <div className="contact-field contact-full">
                <label htmlFor="contact-message">YOUR MESSAGE *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us where you want to go..."
                  required
                  minLength={5}
                  maxLength={3000}
                />
              </div>

            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? "SENDING..." : "SEND YOUR MESSAGE"}
              {!loading && <span>↗</span>}
            </button>

            {/* FORM STATUS */}
            {statusMessage && (
              <p
                className={`contact-${status}`}
                role={status === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {statusMessage}
              </p>
            )}

            <p className="contact-form-small">
              We'll get back to you as soon as possible.
            </p>

          </form>
        </div>
      </section>

      {/* TERMS & CONDITIONS */}
      <p className="contact-terms-line">
        By using this website, you agree to our{" "}
        <a href="/terms">Terms &amp; Conditions</a>.
      </p>

      {/* INSTAGRAM CTA */}
      <section className="contact-social">
        <div className="contact-container contact-social-content">

          <div>
            <span>FOLLOW THE JOURNEY</span>

            <h2>
              THE STORIES
              <br />
              DON'T END HERE.
            </h2>

            <p>
              Explore our journeys, meet our community and find inspiration
              for your next adventure.
            </p>
          </div>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-btn"
          >
            FOLLOW OUR JOURNEY <span>↗</span>
          </a>

        </div>
      </section>

    </main>
  );
}
