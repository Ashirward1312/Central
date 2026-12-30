import { Link } from "react-router-dom";
import { PiArrowRightBold, PiCheckBold } from "react-icons/pi";
import { Count, Title } from "./Motion";
import dusk from "../Images/site/dusk.webp";

export const CONTACT = {
  email: "Centralavenue637@gmail.com",
  address: "Central Avenue, Kamal Vihar, Sector 7B, CBD Chowk, Raipur, Chhattisgarh 492001",
  hours: "Monday to Saturday, 9:30 AM to 6:30 PM",
  instagram: "https://www.instagram.com/centralavenue.raipur?knvt=Y2c1ZnZza3o5c3o4",
  directions:
    "https://maps.google.com/?q=Central+Avenue,+Kamal+Vihar,+Sector+7B,+CBD+Chowk,+Raipur,+Chhattisgarh+492001",
};

export function Btn({ to, children, variant = "" }) {
  return (
    <Link to={to} className={`btn ${variant}`}>
      <span>{children}</span>
      <PiArrowRightBold aria-hidden="true" />
    </Link>
  );
}

/* Photo that wipes open when it scrolls into view. */
export function Photo({ src, alt, className = "" }) {
  return (
    <figure className={`photo ${className}`} data-r="photo">
      <div className="photo__clip">
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </figure>
  );
}

export function Ticks({ items }) {
  return (
    <ul className="ticks">
      {items.map((item) => (
        <li key={item}>
          <PiCheckBold aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Banner({ title, text, image = dusk }) {
  return (
    <section className="banner">
      <img src={image} alt="" />
      <div className="wrap">
        <Title as="h1">{title}</Title>
        <p>{text}</p>
      </div>
    </section>
  );
}

const STATS = [
  { value: 159, label: "Units in total" },
  { value: 4, label: "Blocks, A to D" },
  { value: 5, label: "Levels in every block" },
  { value: 7470, label: "Sq. m. built-up area" },
];

export function Stats() {
  return (
    <section className="stats" aria-label="Project in numbers">
      <dl className="wrap">
        {STATS.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd><Count value={s.value} /></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function CallBand() {
  return (
    <section className="callband">
      <div className="wrap">
        <div>
          <Title>Come and see the space before you decide</Title>
          <p>Tell us what you want to open. We will share available units and prices, and fix a time for a site visit.</p>
        </div>
        <Btn to="/contact" variant="btn--ink">Book a site visit</Btn>
      </div>
    </section>
  );
}
