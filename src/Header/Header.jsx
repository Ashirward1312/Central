import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { PiCaretDownBold, PiClock, PiDownloadSimpleBold, PiEnvelopeSimple, PiListBold, PiMapPin, PiXBold } from "react-icons/pi";
import { BLOCKS_DATA } from "../data/blocksData";
import { CONTACT } from "../components/Parts";
import brochurePdf from "../Images/Central Avenue Mobile Brochure.pdf";
import logo from "../Images/loho.png";

const BLOCKS = Object.values(BLOCKS_DATA);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [blocksOpen, setBlocksOpen] = useState(false);
  const blocksRef = useRef(null);
  const { pathname } = useLocation();

  const close = () => {
    setMenuOpen(false);
    setBlocksOpen(false);
  };

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    const onDown = (e) => !blocksRef.current?.contains(e.target) && setBlocksOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  // A click on the link of the page you are already on goes back to the top.
  const go = (to) => () => {
    close();
    if (pathname === to) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const link = (to, label) => (
    <NavLink to={to} end onClick={go(to)}>{label}</NavLink>
  );

  return (
    <header className="head">
      <div className="head__strip">
        <div className="wrap head__top">
          <a href={CONTACT.directions} target="_blank" rel="noreferrer"><PiMapPin aria-hidden="true" />Kamal Vihar, Sector 7B, Raipur</a>
          <span><PiClock aria-hidden="true" />Mon to Sat, 9:30 AM to 6:30 PM</span>
          <a href={`mailto:${CONTACT.email}`}><PiEnvelopeSimple aria-hidden="true" />{CONTACT.email}</a>
        </div>
      </div>

      <div className="wrap head__bar">
        <Link to="/" className="head__logo" onClick={go("/")}>
          <img src={logo} alt="" />
          <span>Central<br />Avenue</span>
        </Link>

        <button
          type="button"
          className="head__burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <PiXBold /> : <PiListBold />}
        </button>

        <nav className={`nav${menuOpen ? " is-open" : ""}`} aria-label="Main">
          {link("/", "Home")}
          {link("/about", "About")}
          <div
            className={`nav__drop${blocksOpen ? " is-open" : ""}`}
            ref={blocksRef}
            onPointerEnter={(e) => e.pointerType === "mouse" && setBlocksOpen(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setBlocksOpen(false)}
          >
            <button
              type="button"
              className={pathname.startsWith("/block/") ? "active" : ""}
              aria-expanded={blocksOpen}
              onClick={(e) => setBlocksOpen((o) => (e.nativeEvent.pointerType === "mouse" ? true : !o))}
            >
              Blocks <PiCaretDownBold aria-hidden="true" />
            </button>
            <div className="nav__menu">
              {BLOCKS.map((b) => (
                <NavLink key={b.id} to={`/block/${b.id}`} onClick={go(`/block/${b.id}`)}>
                  {b.name} <small>{b.totalUnits} units</small>
                </NavLink>
              ))}
            </div>
          </div>
          {link("/amenities", "Amenities")}
          {link("/contact", "Contact")}
          <a href={brochurePdf} download="Central-Avenue-Brochure.pdf" className="nav__pdf" onClick={close}>
            <PiDownloadSimpleBold aria-hidden="true" /> Brochure
          </a>
          <Link to="/contact" className="btn" onClick={go("/contact")}><span>Enquire now</span></Link>
        </nav>
      </div>
    </header>
  );
}
