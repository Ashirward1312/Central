import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PiArrowDownBold, PiArrowUpRightBold } from "react-icons/pi";
import EnquiryForm from "../components/EnquiryForm";
import { Photo } from "../components/Parts";
import { Title } from "../components/Motion";
import { BLOCKS_DATA } from "../data/blocksData";
import dusk from "../Images/site/dusk.webp";

export default function BlockDetail() {
  const { id = "a" } = useParams();
  const block = BLOCKS_DATA[id.toLowerCase()] ?? BLOCKS_DATA.a;
  return <Block key={block.id} block={block} />;
}

function Block({ block }) {
  const [floorIndex, setFloorIndex] = useState(1);
  const floor = block.floors[floorIndex];

  useEffect(() => {
    document.title = `${block.name}, Central Avenue | ${block.totalUnits} commercial units in Kamal Vihar, Raipur`;
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      `${block.name} at Central Avenue, Kamal Vihar, Raipur. ${block.tagline} ${block.levels}. Plot area ${block.plotArea} CG RERA: ${block.rera}.`
    );
  }, [block]);

  const specs = [
    [block.developerLabel, block.developer],
    ["CG RERA number", block.rera],
    ["Plot area", block.plotArea],
    ["Units", `${block.totalUnits} (${block.shops} shops, ${block.commercialStores} stores)`],
    ["Roads", block.roads.join(" and ")],
    ["Lifts", block.liftCount],
    ...block.unitSizes.map((u) => [`${u.type} size`, u.dimensions]),
  ];

  return (
    <main>
      <section className="bhero">
        <div className="wrap split">
          <div>
            <Title as="h1">{block.name}</Title>
            <p className="bhero__sub">{block.title}</p>
            <p className="lead">{block.description}</p>
            <a href="#enquire" className="btn"><span>Ask for prices</span><PiArrowDownBold aria-hidden="true" /></a>
            <p className="bhero__rera">CG RERA {block.rera}</p>
          </div>
          <img src={block.image} alt={`${block.name} at Central Avenue, Raipur`} fetchPriority="high" />
        </div>
      </section>

      <section className="sec sec--ink">
        <div className="wrap split split--top">
          <div>
            <Title>Floor by floor</Title>
            <p className="lead" data-r>Choose a level to see how many units it has and what they suit.</p>
            <div className="floor" key={floorIndex} aria-live="polite">
              <h3>{floor.name}</h3>
              <p><b>{floor.count}</b> units</p>
              <p>{floor.description}</p>
            </div>
          </div>
          <div className="tower" role="group" aria-label="Choose a floor">
            {block.floors.map((f, i) => (
              <button key={f.name} type="button" aria-pressed={i === floorIndex} onClick={() => setFloorIndex(i)}>
                <span>{f.name}</span>
                <span className="tower__units" aria-hidden="true">
                  {Array.from({ length: f.count }, (_, n) => <i key={n} />)}
                </span>
                <span>{f.count} units</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split--top">
          <div>
            <Title>Block details</Title>
            <dl className="specs" data-r>
              {specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
          <Photo src={dusk} alt="Central Avenue at dusk" />
        </div>
      </section>

      <section id="enquire" className="sec sec--beige">
        <div className="wrap split split--form">
          <div className="block-enquire">
            <span className="eyebrow">Unit Enquiry</span>
            <Title>{`Interested in ${block.name}?`}</Title>
            <p className="lead" data-r>
              Tell us the floor and size you have in mind. The sales team will confirm what is available,
              the price for that floor and the payment plan.
            </p>
            <dl className="block-enquire__meta" data-r>
              <div>
                <dt>Total units</dt>
                <dd>{block.totalUnits} ({block.shops} shops, {block.commercialStores} stores)</dd>
              </div>
              <div>
                <dt>Plot area</dt>
                <dd>{block.plotArea}</dd>
              </div>
              <div>
                <dt>Frontage</dt>
                <dd>{block.frontage}</dd>
              </div>
              <div>
                <dt>CG RERA</dt>
                <dd>{block.rera}</dd>
              </div>
            </dl>
          </div>
          <EnquiryForm block={block.name} />
        </div>
      </section>

      <nav className="others wrap" aria-label="Other blocks">
        {Object.values(BLOCKS_DATA).filter((b) => b.id !== block.id).map((b) => (
          <Link key={b.id} to={`/block/${b.id}`}>
            <b>{b.name}</b>
            <span>{b.totalUnits} units, {b.plotArea}</span>
            <PiArrowUpRightBold aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </main>
  );
}
