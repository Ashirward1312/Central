import { PiArrowUpRightBold, PiClockLight, PiEnvelopeSimpleLight, PiMapPinLight } from "react-icons/pi";
import EnquiryForm from "../components/EnquiryForm";
import { Banner, CONTACT } from "../components/Parts";
import { Title } from "../components/Motion";

const MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56650.60292679285!2d81.62569485010785!3d21.197106900000016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dd0063b1d8e5%3A0x80466aaac4a8af40!2sCentral%20Avenue!5e1!3m2!1sen!2sin!4v1797924548285!5m2!1sen!2sin";

export default function Contact() {
  return (
    <main>
      <Banner title="Contact us" text="Ask for prices, check which units are free, or fix a time to visit." />

      <section className="sec sec--beige">
        <div className="wrap split split--form">
          <div className="contact-info">
            <span className="eyebrow">Get in touch</span>
            <Title>Visit, write or send the form</Title>
            <p className="lead" data-r>
              Planning a shop, café, clinic or office in Kamal Vihar? Reach out to our site office or fill in the enquiry form.
            </p>

            <ul className="reach-cards">
              <li className="reach-card" data-r>
                <span className="reach-card__icon" aria-hidden="true"><PiMapPinLight /></span>
                <div>
                  <h3>Site office</h3>
                  <a href={CONTACT.directions} target="_blank" rel="noreferrer">{CONTACT.address}</a>
                </div>
              </li>
              <li className="reach-card" data-r>
                <span className="reach-card__icon" aria-hidden="true"><PiEnvelopeSimpleLight /></span>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
              </li>
              <li className="reach-card" data-r>
                <span className="reach-card__icon" aria-hidden="true"><PiClockLight /></span>
                <div>
                  <h3>Office hours</h3>
                  <p>{CONTACT.hours}</p>
                </div>
              </li>
            </ul>
          </div>

          <EnquiryForm />
        </div>
      </section>

      <section className="sec map-sec">
        <div className="wrap">
          <div className="sec__top">
            <div>
              <span className="eyebrow">Location</span>
              <Title>Find us at CBD Chowk</Title>
            </div>
            <a className="btn btn--ink" href={CONTACT.directions} target="_blank" rel="noreferrer">
              <span>Open in Google Maps</span>
              <PiArrowUpRightBold aria-hidden="true" />
            </a>
          </div>
          <div className="map-frame" data-r>
            <iframe
              className="map"
              title="Central Avenue on Google Maps"
              src={MAP}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}
