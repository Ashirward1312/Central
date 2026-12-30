import { Link, useLocation } from "react-router-dom";
import { PiClock, PiEnvelopeSimple, PiInstagramLogo, PiMapPin } from "react-icons/pi";
import { BLOCKS_DATA } from "../data/blocksData";
import { CONTACT } from "../components/Parts";
import logo from "../Images/Logo01.png";

const PAGES = [
  ["/", "Home"],
  ["/about", "About"],
  ["/amenities", "Amenities"],
  ["/contact", "Contact"],
];

export default function Footer() {
  const { pathname } = useLocation();
  const link = (to, label) => (
    <Link key={to} to={to} onClick={() => pathname === to && window.scrollTo({ top: 0, behavior: "smooth" })}>{label}</Link>
  );

  return (
    <footer className="foot">
      <div className="wrap foot__cols">
        <div>
          <Link to="/" className="foot__logo">
            <img src={logo} alt="" />
            <span>Central<br />Avenue</span>
          </Link>
          <p>Shops, offices and restaurant spaces in Kamal Vihar, Raipur. Possession ready.</p>
          <a className="foot__social" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
            <PiInstagramLogo aria-hidden="true" /> Follow us on Instagram
          </a>
        </div>
        <nav aria-label="Pages">
          <h2>Pages</h2>
          {PAGES.map(([to, label]) => link(to, label))}
        </nav>
        <nav aria-label="Blocks">
          <h2>Blocks</h2>
          {Object.values(BLOCKS_DATA).map((b) => link(`/block/${b.id}`, b.name))}
        </nav>
        <address>
          <h2>Contact</h2>
          <a href={CONTACT.directions} target="_blank" rel="noreferrer"><PiMapPin aria-hidden="true" />{CONTACT.address}</a>
          <a href={`mailto:${CONTACT.email}`}><PiEnvelopeSimple aria-hidden="true" />{CONTACT.email}</a>
          <span><PiClock aria-hidden="true" />{CONTACT.hours}</span>
        </address>
      </div>
      <div className="wrap foot__end">
        <span>© {new Date().getFullYear()} Central Avenue. All rights reserved.</span>
        <span>Designed and developed by <a href="https://spadvertising.in/" target="_blank" rel="noopener noreferrer">SP Advertising</a></span>
      </div>
    </footer>
  );
}
