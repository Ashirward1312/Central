import { Banner, Btn, CallBand, Photo, Stats, Ticks } from "../components/Parts";
import { Title } from "../components/Motion";
import { BLOCKS_DATA } from "../data/blocksData";
import front from "../Images/site/front.webp";
import parking from "../Images/site/parking.webp";

export default function About() {
  return (
    <main>
      <Banner title="About Central Avenue" text="Four blocks of commercial space at the entrance of Kamal Vihar, Raipur." />

      <section className="sec">
        <div className="wrap split">
          <div>
            <Title>Built for people who run a business</Title>
            <p className="lead" data-r>
              Central Avenue was planned as a commercial project from the first drawing. Shops face the
              road, stores and offices sit above them, and parking goes around the buildings so visitors
              can walk straight in.
            </p>
            <div data-r>
              <Ticks items={["Retail and dining spaces", "Office suites", "Car and two-wheeler parking", "Ready for possession"]} />
              <Btn to="/contact">Talk to our team</Btn>
            </div>
          </div>
          <Photo src={front} alt="Front view of a Central Avenue block" />
        </div>
      </section>

      <Stats />

      <section className="sec sec--grey">
        <div className="wrap">
          <div className="sec__top">
            <Title>Who is behind each block</Title>
            <p>Every block is registered separately with CG RERA. You can check these numbers on the RERA website.</p>
          </div>
          <div className="tablewrap" data-r>
            <table className="table">
              <thead><tr><th>Block</th><th>Developer or promoter</th><th>RERA number</th><th>Plot area</th><th>Units</th></tr></thead>
              <tbody>
                {Object.values(BLOCKS_DATA).map((b) => (
                  <tr key={b.id}><th scope="row">{b.name}</th><td>{b.developer}</td><td>{b.rera}</td><td>{b.plotArea}</td><td>{b.totalUnits}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="wide"><img src={parking} alt="Central Avenue seen from the road junction" loading="lazy" /></section>
      <CallBand />
    </main>
  );
}
