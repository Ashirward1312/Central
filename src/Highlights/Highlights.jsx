import { Link } from "react-router-dom";
import { PiArrowRightBold, PiArrowUpRightBold, PiBarbellLight, PiBriefcaseLight, PiForkKnifeLight, PiScissorsLight, PiStorefrontLight } from "react-icons/pi";
import { Btn, Photo, Stats, Ticks } from "../components/Parts";
import { Title } from "../components/Motion";
import { BLOCKS_DATA } from "../data/blocksData";
import front from "../Images/site/front.webp";
import dusk from "../Images/site/dusk.webp";
import food from "../Images/site/food.webp";
import parking from "../Images/site/parking.webp";
import evening from "../Images/site/evening.webp";

const USES = [
  { Icon: PiStorefrontLight, title: "Retail shops", text: "Glass-front shops on the ground and upper floors, easy to spot from the street." },
  { Icon: PiForkKnifeLight, title: "Cafés and restaurants", text: "Commercial kitchen provisions, outdoor dining areas and a food court on site." },
  { Icon: PiBriefcaseLight, title: "Offices", text: "Office suites with good daylight, for small teams or a full floor." },
  { Icon: PiBarbellLight, title: "Gyms and studios", text: "Larger units for gyms, yoga studios and wellness centres." },
  { Icon: PiScissorsLight, title: "Salons and clinics", text: "Units suited to salons, spas and clinics, close to the homes of Kamal Vihar." },
];

export default function Highlights() {
  return (
    <>
      <section className="sec">
        <div className="wrap split">
          <div className="collage">
            <Photo src={front} alt="Front view of a Central Avenue block with parked cars" />
            <Photo src={food} alt="Outdoor dining around Central Avenue" />
            <Photo src={dusk} alt="Central Avenue lit up at dusk" />
          </div>
          <div>
            <Title>A working address on the main road</Title>
            <p className="lead" data-r>
              Central Avenue stands at the entrance of Kamal Vihar, near Deopuri. It has four separate
              blocks with shops, stores, offices and places to eat, and homes all around it.
            </p>
            <div data-r>
              <Ticks items={["Possession ready", "RERA registered blocks", "Close to Shubham K Mart", "Easy access to major roads"]} />
              <Btn to="/about">More about us</Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec--grey">
        <div className="wrap">
          <div className="sec__top">
            <Title>What can you open here?</Title>
            <Btn to="/amenities" variant="btn--ink">See amenities</Btn>
          </div>
          <ul className="rows">
            {USES.map(({ Icon, title, text }) => (
              <li key={title} data-r>
                <Link to="/contact">
                  <Icon className="rows__icon" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="rows__go"><PiArrowRightBold aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stats />

      <section className="sec">
        <div className="wrap">
          <div className="sec__top">
            <Title>Pick a block</Title>
            <p>Each block has its own RERA registration, road frontage and unit sizes. Open one to see its floors.</p>
          </div>
          <div className="blocks">
            {Object.values(BLOCKS_DATA).map((b, i) => (
              <Link key={b.id} to={`/block/${b.id}`} className="block" data-r style={{ "--d": `${(i % 2) * 120}ms` }}>
                <img src={b.image} alt={`${b.name}, Central Avenue`} loading="lazy" />
                <div>
                  <h3>{b.name}</h3>
                  <p>{b.shops} shops, {b.commercialStores} stores, on {b.frontage}.</p>
                </div>
                <PiArrowUpRightBold aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--grey">
        <div className="wrap split">
          <div>
            <Title>A proper place for food businesses</Title>
            <p className="lead" data-r>
              The dining zone is planned for restaurants, cafés and quick-service brands, with
              seating outside as well as in.
            </p>
            <div data-r>
              <Ticks items={["Kitchen provisions in place", "Outdoor dining areas", "Food court setting", "Room for national and local brands"]} />
              <Btn to="/contact">Ask about food units</Btn>
            </div>
          </div>
          <Photo src={food} alt="Diners at the outdoor tables of Central Avenue" />
        </div>
      </section>

      <section className="sec sec--ink">
        <div className="wrap split">
          <Photo src={parking} alt="Car parking around the Central Avenue blocks" />
          <div>
            <Title>Easy to reach, easy to park</Title>
            <dl className="facts">
              <div data-r><dt>Roads</dt><dd>75 m, 12 m and 7.5 m wide roads run along the blocks.</dd></div>
              <div data-r><dt>Cars</dt><dd>Marked bays with wide lanes between them.</dd></div>
              <div data-r><dt>Two-wheelers</dt><dd>A separate zone, away from the car bays.</dd></div>
              <div data-r><dt>Nearby</dt><dd>Kamal Vihar homes, Deopuri, CBD Chowk and Shubham K Mart.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="wide" aria-hidden="true"><img src={evening} alt="" loading="lazy" /></section>
    </>
  );
}

